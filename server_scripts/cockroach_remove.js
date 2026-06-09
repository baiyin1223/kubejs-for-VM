// 定义需要控制生成的生物ID列表
const CONTROLLED_MOBS = [
    'alexsmobs:cockroach',
    'alexsmobs:crimson_mosquito',
    'alexsmobs:fly',
    'alexsmobs:centipede_head'
];

// 单个事件监听处理所有受控生物的生成
EntityEvents.spawned(CONTROLLED_MOBS, (event) => {
    const server = event.server;
    if (!server.persistentData.contains('cockroachSpawnEnabled')) {
        server.persistentData.putBoolean('cockroachSpawnEnabled', true);
    }
    if (!server.persistentData.getBoolean('cockroachSpawnEnabled')) {
        event.cancel();
    }
});

// 指令注册
ServerEvents.commandRegistry(event => {
    const { commands } = event;

    // 启用指令
    event.register(
        commands.literal('cockroachenable')
            .executes((ctx) => {
                const server = ctx.source.server;
                server.persistentData.putBoolean('cockroachSpawnEnabled', true);
                server.tell('§a虫子生成已启用');
                return 1;
            })
    );

    // 禁用指令
    event.register(
        commands.literal('cockroachdisable')
            .executes((ctx) => {
                const server = ctx.source.server;
                server.persistentData.putBoolean('cockroachSpawnEnabled', false);
                server.tell('§c虫子生成已禁用');
                return 1;
            })
    );

    // 状态查询指令
    event.register(
        commands.literal('cockroachstatus')
            .executes((ctx) => {
                const server = ctx.source.server;
                if (!server.persistentData.contains('cockroachSpawnEnabled')) {
                    server.persistentData.putBoolean('cockroachSpawnEnabled', true);
                }
                const status = server.persistentData.getBoolean('cockroachSpawnEnabled') ? '§a启用' : '§c禁用';
                server.tell('§e虫子生成当前状态: ' + status);
                return 1;
            })
    );
});

// 物品右键事件
ItemEvents.rightClicked(event => {
    if (event.getHand() !== 'MAIN_HAND') return;
    if (!event.player.shiftKeyDown) return;

    const server = event.server;

    if (event.item.id === 'baiyin:insecticide') {
        server.persistentData.putBoolean('cockroachSpawnEnabled', false);
        event.player.mainHandItem.shrink(1);
        event.player.tell('§c虫子生成已禁用');
    }

    if (event.item.id === 'baiyin:purifier') {
        server.persistentData.putBoolean('cockroachSpawnEnabled', true);
        event.player.mainHandItem.shrink(1);
        event.player.tell('§a虫子生成已启用');
    }
});

// 存档加载时初始化
ServerEvents.loaded(event => {
    const server = event.server;
    if (!server.persistentData.contains('cockroachSpawnEnabled')) {
        server.persistentData.putBoolean('cockroachSpawnEnabled', true);
    }
});