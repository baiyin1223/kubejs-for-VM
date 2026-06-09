// ==================== 接收服务器同步的额外等级 ====================
NetworkEvents.dataReceived('kubejs:sync_extra_level', event => {
    const extraLevel = event.data.level;
    const player = event.player;
    // 存储到客户端 persistentData
    player.getPersistentData().putInt('extra_level', extraLevel);
    console.log(`客户端收到额外等级同步: ${extraLevel}`);
});

// ClientEvents.paintScreen 在 KubeJS 7 中已移除
// 替代方案：使用 NeoForge RenderGuiLayerEvent.Post 监听 CHAT 层之后渲染
// 这确保文字绘制在聊天面板之上
NativeEvents.onEvent('net.neoforged.neoforge.client.event.RenderGuiLayerEvent$Post', event => {
    // 只在 CHAT 层渲染完成后绘制（VanillaGuiLayers.CHAT = "minecraft:chat"）
    var layerName = event.getName().toString();
    if (layerName !== 'minecraft:chat') { return; }

    // F1隐藏HUD时不渲染
    var mc = Java.loadClass('net.minecraft.client.Minecraft').getInstance();
    if (mc.options.hideGui) { return; }

    var player = Client.player;

    if (!player || !player.isAlive()) {
        return;
    }

    var guiGraphics = event.getGuiGraphics();
    var screenWidth = guiGraphics.guiWidth();
    var screenHeight = guiGraphics.guiHeight();

    // 检查是否在物品栏界面
    if (Client.screen) { return; }
    if (player.isCreative() || player.isSpectator()) { return; }

    var textY = screenHeight - 57;

    var extraLevel, persistentData;
    try {
        persistentData = player.getPersistentData();
        if (persistentData) {
            extraLevel = persistentData.getInt('extra_level');
        }
    } catch (e) {
        return;
    }

    if (!extraLevel || extraLevel === 0) { return; }

    var extraLevelname = "";
    var displayline = "";
    if (extraLevel === 1) {
        extraLevelname = "§l§d§r§5Ⅰ绯夜王冠";
        displayline = '§d===========';
    } else if (extraLevel === 2) {
        extraLevelname = "§l§d§r§5Ⅱ幽月血冕";
        displayline = '§d===========';
    } else if (extraLevel === 3) {
        extraLevelname = "§l§d§r§5Ⅲ寂夜猩红";
        displayline = '§d===========';
    } else if (extraLevel === 4) {
        extraLevelname = "§l§d§r§5Ⅳ夜烬王座";
        displayline = '§d===========';
    } else if (extraLevel === 5) {
        extraLevelname = "§l§d§r§5Ⅴ§k§4一§r§5寂夜万暗之主§r§k§4一§r§r§5Ⅴ";
        displayline = '§d===================';
    } else { return; }

    // 使用 5 参数版本 drawString(Font, Component, int, int, int) 避免 Rhino 重载歧义
    var font = Client.font;
    var comp1 = Text.string(displayline);
    var comp2 = Text.string(extraLevelname);
    var ix1 = ((screenWidth - font.width(comp1)) / 2) | 0;
    var ix2 = ((screenWidth - font.width(comp2)) / 2) | 0;
    var iy1 = (textY - 9) | 0;
    var iy2 = (textY) | 0;
    var color = 0xFFFFFF;
    // 使用较高 Z 值确保绘制在聊天面板之上
    guiGraphics.pose().pushPose();
    guiGraphics.pose().translate(0, 0, 400);
    guiGraphics.drawString(font, comp1, ix1, iy1, color);
    guiGraphics.drawString(font, comp2, ix2, iy2, color);
    guiGraphics.pose().popPose();
});