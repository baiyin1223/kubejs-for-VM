// ==================== 生命值与护甲值数字显示 ====================
// 在生命值条右侧显示 (当前/最大) ，在护甲值条右侧显示护甲数值

NativeEvents.onEvent('net.neoforged.neoforge.client.event.RenderGuiLayerEvent$Post', event => {
    var layerName = event.getName().toString();
    if (layerName !== 'minecraft:chat') { return; }

    // F1隐藏HUD时不渲染
    var mc = Java.loadClass('net.minecraft.client.Minecraft').getInstance();
    if (mc.options.hideGui) { return; }

    var player = Client.player;
    if (!player || !player.isAlive()) { return; }
    if (player.isCreative() || player.isSpectator()) { return; }
    if (Client.screen) { return; }

    var guiGraphics = event.getGuiGraphics();
    var screenWidth = guiGraphics.guiWidth();
    var screenHeight = guiGraphics.guiHeight();
    var font = Client.font;

    // ===== 生命值文字 =====
    var currentHealth = Math.ceil(player.getHealth());
    var maxHealth = Math.ceil(player.getMaxHealth());
    var healthText = currentHealth + "/" + maxHealth;
    var healthComp = Text.string("§c" + healthText);

    // 生命值条起始X: screenWidth/2 - 91
    // 文字渲染在条左侧，向左偏移文字宽度 + 2px间距
    var healthBarLeft = ((screenWidth / 2) - 91) | 0;
    var healthBarY = (screenHeight - 40 + 1) | 0;

    // ===== 护甲值文字 =====
    var armorValue = player.getArmorValue();
    var armorText = "" + armorValue;
    var armorComp = Text.string("§7" + armorText);

    // 护甲条在生命值条上方一行 (Y - 10)
    var armorBarLeft = healthBarLeft;
    var armorBarY = (healthBarY - 10) | 0;

    // 绘制，使用较高Z值确保可见
    guiGraphics.pose().pushPose();
    guiGraphics.pose().translate(0, 0, 200);

    // 生命值数字渲染在条左侧，向左偏移文字宽度 + 2px间距
    var healthTextWidth = font.width(healthComp);
    guiGraphics.drawString(font, healthComp, healthBarLeft - healthTextWidth - 2, healthBarY, 0xFFFFFF);

    // 护甲值仅在大于0时显示
    if (armorValue > 0) {
        var armorTextWidth = font.width(armorComp);
        guiGraphics.drawString(font, armorComp, armorBarLeft - armorTextWidth - 2, armorBarY, 0xFFFFFF);
    }

    guiGraphics.pose().popPose();
});
