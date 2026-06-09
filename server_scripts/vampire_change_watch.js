
ItemEvents.rightClicked(event => {
    if (!event.player.shiftKeyDown) return;

    if (event.item.id !== 'baiyin:human_watch') return;

    const playerId = event.player.username;

    event.server.runCommandSilent(`/vampirism level vampirism:vampire 0 ${playerId}`);
    event.player.tell('§a你已变为人类！');
});
ItemEvents.rightClicked(event => {
    if (!event.player.shiftKeyDown) return;

    if (event.item.id !== 'baiyin:vampire_watch') return;

    const playerId = event.player.username;

    event.server.runCommandSilent(`/vampirism level vampirism:vampire 14 ${playerId}`);
    event.server.runCommandSilent(`/vampirism lord-level 5 ${playerId}`);
    event.player.tell('§4你已成为血族领主！');
});
ItemEvents.rightClicked(event => {
    if (!event.player.shiftKeyDown) return;

    if (event.item.id !== 'baiyin:hunter_watch') return;

    const playerId = event.player.username;

    event.server.runCommandSilent(`/vampirism level vampirism:hunter 14 ${playerId}`);
    event.server.runCommandSilent(`/vampirism lord-level 5 ${playerId}`);
    event.player.tell('§b你已成为猎人领主！');
});
ItemEvents.rightClicked(event => {
    if (!event.player.shiftKeyDown) return;

    if (event.item.id !== 'baiyin:werewolf_watch') return;

    const playerId = event.player.username;

    event.server.runCommandSilent(`/vampirism level werewolves:werewolf 14 ${playerId}`);
    event.server.runCommandSilent(`/vampirism lord-level 5 ${playerId}`);
    event.player.tell('§3你已成为阿尔法狼人！');
});
ItemEvents.rightClicked(event => {
    if (!event.player.shiftKeyDown) return;

    if (event.item.id !== 'baiyin:steam_source_emblem') return;

    const playerId = event.player.username;

    event.server.runCommandSilent(`/vampirism levelup ${playerId}`);
    event.player.mainHandItem.shrink(1)

    event.player.tell('§e你已成为更高阶的存在！');
});
const watchTransformCounts = {};


ItemEvents.firstLeftClicked(event => {
    if (!event.player.shiftKeyDown) return;
    if (event.item.id !== 'baiyin:final_watch') return;

    const player = event.player;
    const playerName = player.getName().getString();
    const playerId = player.username;

    const transformSequence = [
        {
            name: '人类',
            commands: [`/vampirism level vampirism:vampire 0 ${playerId}`],
            message: '§a你已变为人类！',
            sound: 'minecraft:block.note_block.harp',
            pitch: 1.0
        },
        {
            name: '血族领主',
            commands: [
                `/vampirism level vampirism:vampire 14 ${playerId}`,
                `/vampirism lord-level 5 ${playerId}`
            ],
            message: '§4你已成为血族领主！',
            sound: 'minecraft:block.note_block.bass',
            pitch: 0.8
        },
        {
            name: '猎人领主',
            commands: [
                `/vampirism level vampirism:hunter 14 ${playerId}`,
                `/vampirism lord-level 5 ${playerId}`
            ],
            message: '§b你已成为猎人领主！',
            sound: 'minecraft:block.note_block.snare',
            pitch: 1.2
        },
        {
            name: '阿尔法狼人',
            commands: [
                `/vampirism level werewolves:werewolf 14 ${playerId}`,
                `/vampirism lord-level 5 ${playerId}`
            ],
            message: '§3你已成为阿尔法狼人！',
            sound: 'minecraft:block.note_block.bell',
            pitch: 1.5
        }
    ];

    let currentCount = watchTransformCounts[playerName] || 0;
    //执行当前次数对应的形态转换
    const currentTransform = transformSequence[currentCount];
    if (!currentTransform) {
        player.tell('§c转换出错');
        return;
    }

    // 播放音符盒音效（使用服务器命令）
    const soundCommands = {
        'minecraft:block.note_block.harp': `execute at ${playerId} run playsound minecraft:block.note_block.harp block ${playerId} ~ ~ ~ 1 1.0`,
        'minecraft:block.note_block.bass': `execute at ${playerId} run playsound minecraft:block.note_block.bass block ${playerId} ~ ~ ~ 1 0.8`,
        'minecraft:block.note_block.snare': `execute at ${playerId} run playsound minecraft:block.note_block.snare block ${playerId} ~ ~ ~ 1 1.2`,
        'minecraft:block.note_block.bell': `execute at ${playerId} run playsound minecraft:block.note_block.bell block ${playerId} ~ ~ ~ 1 1.5`
    };

    try {
        event.server.runCommandSilent(soundCommands[currentTransform.sound]);
    } catch (e) {
        console.log('音效播放失败:', e);
    }

    // 执行指令
    currentTransform.commands.forEach(cmd => {
        try {
            event.server.runCommandSilent(cmd);
        } catch (e) {
            player.tell(`§c执行失败：${cmd}`);
        }
    });

    // 发送提示消息
    player.tell(currentTransform.message);

    // 3. 计算下一次次数并更新（循环：0→1→2→3→0）
    const nextCount = (currentCount + 1) % transformSequence.length;
    watchTransformCounts[playerName] = nextCount;
})

