// ============================================
// 武器强化系统 - Tooltip显示
// ============================================

// 强化配置（与server_scripts保持同步）
const ENHANCE_CONFIG = {
    'vampirism:heart_striker_normal': {
        stages: [
            { maxCount: 30, fluid: 'vampirism:blood', bloodCost: 500 },
            { maxCount: 60, fluid: 'kubejs:pure_blood', bloodCost: 250 },
            { maxCount: 100, fluid: 'kubejs:pure_blood', bloodCost: 500 }
        ]
    },
    'vampirism:heart_striker_enhanced': {
        stages: [
            { maxCount: 50, fluid: 'vampirism:blood', bloodCost: 800 },
            { maxCount: 100, fluid: 'kubejs:pure_blood', bloodCost: 250 },
            { maxCount: 200, fluid: 'kubejs:magic_blood', bloodCost: 800 }
        ]
    },
    'vampirism:heart_striker_ultimate': {
        stages: [
            { maxCount: 50, fluid: 'vampirism:blood', bloodCost: 900 },
            { maxCount: 100, fluid: 'kubejs:pure_blood', bloodCost: 250 },
            { maxCount: 200, fluid: 'kubejs:magic_blood', bloodCost: 800 },
            { maxCount: 500, fluid: 'kubejs:epic_blood', bloodCost: 500 },
            { maxCount: 1000, fluid: 'kubejs:epic_blood1', bloodCost: 1000 }
        ]
    },
    'vampirism:heart_seeker_normal': {
        stages: [
            { maxCount: 30, fluid: 'vampirism:blood', bloodCost: 500 },
            { maxCount: 60, fluid: 'kubejs:pure_blood', bloodCost: 250 },
            { maxCount: 100, fluid: 'kubejs:pure_blood', bloodCost: 500 }
        ]
    },
    'vampirism:heart_seeker_enhanced': {
        stages: [
            { maxCount: 50, fluid: 'vampirism:blood', bloodCost: 800 },
            { maxCount: 100, fluid: 'kubejs:pure_blood', bloodCost: 250 },
            { maxCount: 200, fluid: 'kubejs:magic_blood', bloodCost: 800 }
        ]
    },
    'vampirism:heart_seeker_ultimate': {
        stages: [
            { maxCount: 50, fluid: 'vampirism:blood', bloodCost: 900 },
            { maxCount: 100, fluid: 'kubejs:pure_blood', bloodCost: 250 },
            { maxCount: 200, fluid: 'kubejs:magic_blood', bloodCost: 800 },
            { maxCount: 500, fluid: 'kubejs:epic_blood', bloodCost: 500 },
            { maxCount: 1000, fluid: 'kubejs:epic_blood1', bloodCost: 1000 }
        ]
    }
};

// 伤害配置（与startup_scripts保持同步）
const ENHANCE_DAMAGE_CONFIG = {
    'vampirism:heart_striker_normal': {
        baseDamage: 0.0,
        damagePerEnhance: 0.3
    },
    'vampirism:heart_striker_enhanced': {
        baseDamage: 0.0,
        damagePerEnhance: 0.4
    },
    'vampirism:heart_striker_ultimate': {
        baseDamage: 0.0,
        damagePerEnhance: 0.5
    },
    'vampirism:heart_seeker_normal': {
        baseDamage: 0.0,
        damagePerEnhance: 0.3
    },
    'vampirism:heart_seeker_enhanced': {
        baseDamage: 0.0,
        damagePerEnhance: 0.4
    },
    'vampirism:heart_seeker_ultimate': {
        baseDamage: 0.0,
        damagePerEnhance: 0.5
    }
};

// 阶段名称映射
const STAGE_NAMES = {
    'vampirism:blood': '§b血铸',
    'kubejs:pure_blood': '§c纯化',
    'kubejs:magic_blood': '§4蕴魔',
    'kubejs:epic_blood': '§d史诗',
    'kubejs:epic_blood1': '§d终末'
};

// 获取当前阶段索引
function getStageIndex(itemConfig, currentEnhance) {
    let i;
    for (i = 0; i < itemConfig.stages.length; i++) {
        if (currentEnhance < itemConfig.stages[i].maxCount) {
            return i;
        }
    }
    return itemConfig.stages.length - 1;
}

// 获取最大强化次数
function getMaxEnhance(itemConfig) {
    return itemConfig.stages[itemConfig.stages.length - 1].maxCount;
}

// 1.21: 通过 DataComponents.CUSTOM_DATA 读取自定义数据
var $DataComponents = Java.loadClass('net.minecraft.core.component.DataComponents');

// Tooltip事件 - KubeJS 7 两步注册：
// 1. 通过 modifyTooltips 为每把武器注册 dynamic() 动作（标识符 = 物品ID）
// 2. 通过 dynamicTooltips 处理动态内容

// Step 1: 注册 dynamic tooltip 动作
ItemEvents.modifyTooltips(event => {
    Object.keys(ENHANCE_CONFIG).forEach(function (itemId) {
        event.modify(itemId, function (builder) {
            builder.dynamic(itemId);
        });
    });
});

// Step 2: 处理动态 tooltip 内容
Object.keys(ENHANCE_CONFIG).forEach(function (itemId) {
    var currentItemConfig = ENHANCE_CONFIG[itemId];
    var currentDamageConfig = ENHANCE_DAMAGE_CONFIG[itemId];

    ItemEvents.dynamicTooltips(itemId, event => {
        var enhanceCount, maxEnhance, stageIndex, currentStage, stageName, damagePerEnhance;
        var prevMaxCount, stageProgress;

        // event.item 是原生 ItemStack，需通过 DataComponents API 读取
        enhanceCount = 0;
        try {
            var customDataComponent = event.item.get($DataComponents.CUSTOM_DATA);
            if (customDataComponent) {
                enhanceCount = customDataComponent.copyTag().getInt('EnhanceCount');
            }
        } catch (e) {
            enhanceCount = 0;
        }

        maxEnhance = getMaxEnhance(currentItemConfig);
        damagePerEnhance = currentDamageConfig.damagePerEnhance;

        if (enhanceCount === 0) {
            // 未强化
            event.add([
                Text.of('§7可强化，请查看任务书'),
                Text.of('§8每次强化: +' + damagePerEnhance + ' 攻击伤害'),
                Text.of('§8强化上限: ' + maxEnhance + ' 次')
            ]);
        } else if (enhanceCount >= maxEnhance) {
            // 已达上限
            event.add([
                Text.of('§d§l你已铸成完美之剑'),
                Text.of('§7强化次数: §f' + enhanceCount + '§8/§7' + maxEnhance),
                Text.of('§7攻击加成: §c+' + (enhanceCount * damagePerEnhance).toFixed(1))
            ]);
        } else {
            // 正常强化中
            stageIndex = getStageIndex(currentItemConfig, enhanceCount);
            currentStage = currentItemConfig.stages[stageIndex];
            stageName = STAGE_NAMES[currentStage.fluid] || currentStage.fluid;

            if (stageIndex > 0) {
                prevMaxCount = currentItemConfig.stages[stageIndex - 1].maxCount;
            } else {
                prevMaxCount = 0;
            }
            stageProgress = enhanceCount - prevMaxCount;

            event.add([
                Text.of('§7强化次数: §f' + enhanceCount + '§8/§7' + maxEnhance),
                Text.of('§7当前阶段: ' + stageName + ' §8(' + (stageIndex + 1) + '/' + currentItemConfig.stages.length + ')'),
                Text.of('§8  阶段进度: §f' + stageProgress + '§8/§7' + (currentStage.maxCount - prevMaxCount)),
                Text.of('§7攻击加成: §c+' + (enhanceCount * damagePerEnhance).toFixed(1))
            ]);
        }
    });
});


// 吸血鬼武器强化


Ponder.registry((event) => {
    event.create([
        'vampirism:blood_pedestal',
        'vampirism:heart_striker_normal',
        'vampirism:heart_striker_enhanced',
        'vampirism:heart_striker_ultimate',
        'vampirism:heart_seeker_normal',
        'vampirism:heart_seeker_enhanced',
        'vampirism:heart_seeker_ultimate'
    ])
        .scene(
            'kubejs:vampiresword_strenthen',
            '吸血鬼武器强化',
            'kubejs:vampiresword_strenthen',
            (scene) => {
                // 显示完整结构
                scene.showStructure();
                scene.idle(20);
                scene.addKeyframe();

                scene.text(60, '这是吸血鬼武器强化系统，需要搭建特定的多方块结构', [3, 5, 3])
                    .placeNearTarget();
                scene.idle(70);

                // 关键帧：准备放入武器
                scene.addKeyframe();

                scene.showControls(50, [3, 4, 3], "down")
                    .rightClick()
                    .withItem('vampirism:heart_seeker_ultimate')

                scene.text(50, '血之基座里放入武器', [3, 3, 3])
                    .placeNearTarget();

                scene.idle(60);

                // 关键帧：介绍烈焰人燃烧室
                scene.addKeyframe();

                scene.text(60, '烈焰人燃烧室需要超级加热', [3, 1, 3])
                    .placeNearTarget();

                scene.showControls(60, [3, 0, 3], "up")
                    .rightClick()
                    .withItem('create:blaze_cake')

                scene.idle(70);

                // 关键帧：介绍工作盆
                scene.addKeyframe();

                scene.text(60, '工作盆里通入所需流体（查看任务书介绍）', [3, 2, 3])
                    .placeNearTarget();
                scene.idle(70);

                // 关键帧：介绍条件未符合时的状态
                scene.addKeyframe();

                scene.text(70, '条件未符合时，血之基座渲染灰色粒子', [3, 3, 3])
                    .placeNearTarget();
                scene.idle(80);

                // 关键帧：介绍开始强化时的状态
                scene.addKeyframe();

                scene.text(70, '开始强化时，血之基座会每秒渲染一次红色粒子', [3, 3, 3])
                    .placeNearTarget();
                scene.idle(80);

                // 关键帧：介绍强化频率
                scene.addKeyframe();

                scene.text(50, '每10秒强化一次', [3, 3, 3])
                    .placeNearTarget();
                scene.idle(60);

                scene.idle(20);
            }
        );

    //  振奋祭坛

    event.create('vampirism:altar_inspiration')
        .scene(
            'kubejs:altar_inspiration',
            '振奋祭坛',
            'kubejs:altar_inspiration',
            (scene) => {
                // 显示完整结构
                scene.showStructure();
                scene.idle(20);
                scene.addKeyframe();

                scene.text(60, '这是振奋祭坛', [2, 1, 2])
                    .placeNearTarget();
                scene.idle(70);

                scene.addKeyframe();

                scene.text(60, '用于升级玩家吸血鬼等级，2-4级', [2, 1, 2])
                    .placeNearTarget();
                scene.idle(70);

                scene.addKeyframe();

                scene.showControls(60, [2, 2, 2], "down")
                    .rightClick()
                    .withItem(Item.of('vampirism:blood_bottle[damage=9]'));

                scene.text(60, '使用血瓶右键向其中填充血液', [2, 1, 2])
                    .placeNearTarget();
                scene.idle(70);

                scene.addKeyframe();

                scene.text(60, '或者使用动力泵等方式', [2, 1, 2])
                    .placeNearTarget();
                scene.idle(70);

                scene.addKeyframe();

                scene.showControls(60, [2, 2, 2], "down")
                    .rightClick();

                scene.text(60, '血液足够后空手右键，即可进行升级', [2, 1, 2])
                    .placeNearTarget();
                scene.idle(70);

                scene.addKeyframe();

                scene.idle(20);
            }
        );

    // 药剂祭坛

    event.create(['vampirism:altar_infusion', 'vampirism:altar_pillar', 'vampirism:altar_tip'])
        .scene(
            'kubejs:altar_infusion',
            '药剂祭坛',
            'kubejs:altar_infusion',
            (scene) => {
                // 开始：显示y=0的部分
                scene.showBasePlate();
                scene.idle(20);
                scene.addKeyframe();

                scene.world.setBlocks([3, 1, 3], 'vampirism:altar_infusion')
                scene.world.showSection([3, 1, 3], Direction.DOWN);
                scene.idle(20);

                scene.text(60, '这是药剂祭坛，用于吸血鬼玩家升级，5-14级', [4, 1, 4])
                    .placeNearTarget();
                scene.idle(70);
                scene.addKeyframe();

                scene.world.setBlocks([3, 1, 1], 'vampirism:altar_pillar');
                scene.world.setBlocks([3, 2, 1], 'vampirism:altar_pillar');
                scene.world.setBlocks([3, 3, 1], 'vampirism:altar_pillar');
                scene.world.setBlocks([3, 4, 1], 'vampirism:altar_tip');
                scene.world.showSection([3, 1, 1, 3, 4, 1], Direction.DOWN);
                scene.idle(20);

                scene.text(70, '需要在旁边建造祭坛支柱，2格或3格高，顶部放置祭坛尖锥', [4, 4, 4])
                    .placeNearTarget();
                scene.idle(80);
                scene.addKeyframe();

                scene.world.modifyBlock([3, 1, 1], (state) => state.with('type', 'stone'), false);

                scene.text(60, '使用方块填充祭坛支柱以增加祭坛点数', [4, 1, 2])
                    .placeNearTarget();

                scene.showControls(40, [5, 1, 2], 'right')
                    .rightClick()
                    .withItem('minecraft:stone_bricks');
                scene.idle(70);
                scene.addKeyframe();

                scene.world.modifyBlock([3, 2, 1], (state) => state.with("type", "gold"), false);

                scene.text(70, '不同方块点数不同，石砖1、铁块2、金块3、骨块1.5', [4, 2, 2])
                    .placeNearTarget();

                scene.showControls(40, [5, 2, 2], 'right')
                    .rightClick()
                    .withItem('minecraft:gold_block');
                scene.idle(80);
                scene.addKeyframe();

                scene.text(60, '每级详细点数需求请查看教程书', [4, 4, 2])
                    .placeNearTarget();
                scene.idle(70);
                scene.addKeyframe();

                scene.world.modifyBlock([3, 1, 1], (state) => state.with('type', 'gold'), false);
                scene.world.modifyBlock([3, 2, 1], (state) => state.with("type", "gold"), false);
                scene.world.modifyBlock([3, 3, 1], (state) => state.with("type", "gold"), false);

                // 显示完整结构
                scene.showStructure();
                scene.idle(20);
                scene.addKeyframe();


                scene.text(70, '准备好升级所需材料，在夜晚空手右键药剂祭坛进行仪式', [4, 1, 4])
                    .placeNearTarget();

                scene.showControls(40, [4, 2, 4], 'down')
                    .rightClick();
                scene.idle(80);
                scene.addKeyframe();

                scene.text(60, '每级所需材料请查看教程书', [4, 1, 4])
                    .placeNearTarget();
                scene.idle(70);
                scene.addKeyframe();

                // 结束
                scene.idle(20);
            }
        );
});
