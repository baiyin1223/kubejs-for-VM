ServerEvents.recipes(event => {
    const { create } = event.recipes

    //血瓶注液获得
    create.filling([Item.of('vampirism:blood_bottle[damage=9]')],
        ['minecraft:glass_bottle', Fluid.of('vampirism:blood', 900)]
    )
    //血瓶分液池(有问题，会导致无论damage=？的血瓶都会分900出来)
    //    create.emptying([Fluid.of('vampirism:blood',900),'minecraft:glass_bottle'], 
    //    [Item.of('vampirism:blood_bottle[damage=9]')]
    //)

    //吸血鬼兰花
    create.filling('vampirism:vampire_orchid',
        [Ingredient.of('#minecraft:small_flowers'), Fluid.of('vampirism:blood', 600)]
    )
    //诅咒云杉树苗
    create.filling('vampirism:cursed_spruce_sapling',
        ['minecraft:spruce_sapling', Fluid.of('vampirism:blood', 900)]
    )
    //血杉树苗
    create.filling('vampirism:dark_spruce_sapling',
        ['minecraft:spruce_sapling', Fluid.of('kubejs:pure_blood', 500)]
    )
    //暗石
    create.filling('vampirism:dark_stone',
        ['minecraft:stone', Fluid.of('vampirism:blood', 100)]
    )
    //暗圆石
    create.filling('vampirism:cobbled_dark_stone',
        ['minecraft:cobblestone', Fluid.of('vampirism:blood', 100)]
    )
    //诅咒泥土
    create.filling('vampirism:cursed_earth',
        [Ingredient.of('#minecraft:dirt'), Fluid.of('vampirism:blood', 100)]
    )
    //药剂祭坛
    event.remove({ id: 'vampirism:vampire/altar_infusion' })
    create.mechanical_crafting('vampirism:altar_infusion',
        [
            'A   A',
            'B C B',
            'BDDDB',
            'EBBBE',
            '  E  '
        ],
        {
            A: 'minecraft:lantern',
            B: 'minecraft:gold_ingot',
            C: 'baiyin:blood_crystal',
            D: 'minecraft:crying_obsidian',
            E: 'minecraft:obsidian'
        }
    )
    //祭坛支柱
    event.remove({ id: 'vampirism:vampire/altar_pillar' })
    create.mechanical_crafting('vampirism:altar_pillar',
        [
            'AAA',
            'B B',
            'B B',
            'B B',
            'AAA'
        ],
        {
            A: 'minecraft:stone_bricks',
            B: 'minecraft:stone_brick_wall'
        }
    )
    //祭坛尖锥
    event.remove({ id: 'vampirism:vampire/altar_tip' })
    create.mechanical_crafting('vampirism:altar_tip',
        [
            '  A  ',
            ' ABA ',
            'AAAAA'
        ],
        {
            A: 'minecraft:iron_ingot',
            B: 'minecraft:iron_block'
        }
    )
    //振奋祭坛
    event.remove({ id: 'vampirism:vampire/altar_inspiration' })
    event.shaped('vampirism:altar_inspiration',
        [
            'A A',
            'ABA',
            'CCC'
        ],
        {
            A: 'create:andesite_casing',
            B: 'vampirism:blood_container',
            C: 'create:industrial_iron_block'
        }
    )
    //纯净血液
    create.emptying([Fluid.of('kubejs:pure_blood', 50), 'minecraft:glass_bottle'], 'vampirism:pure_blood_0')
    create.emptying([Fluid.of('kubejs:pure_blood', 100), 'minecraft:glass_bottle'], 'vampirism:pure_blood_1')
    create.emptying([Fluid.of('kubejs:pure_blood', 150), 'minecraft:glass_bottle'], 'vampirism:pure_blood_2')
    create.emptying([Fluid.of('kubejs:pure_blood', 200), 'minecraft:glass_bottle'], 'vampirism:pure_blood_3')
    create.emptying([Fluid.of('kubejs:pure_blood', 250), 'minecraft:glass_bottle'], 'vampirism:pure_blood_4')

    create.filling('vampirism:pure_blood_0', ['minecraft:glass_bottle', Fluid.of('kubejs:pure_blood', 50)])
    create.filling('vampirism:pure_blood_1', ['vampirism:pure_blood_0', Fluid.of('kubejs:pure_blood', 75)])
    create.filling('vampirism:pure_blood_2', ['vampirism:pure_blood_1', Fluid.of('kubejs:pure_blood', 75)])
    create.filling('vampirism:pure_blood_3', ['vampirism:pure_blood_2', Fluid.of('kubejs:pure_blood', 75)])
    create.filling('vampirism:pure_blood_4', ['vampirism:pure_blood_3', Fluid.of('kubejs:pure_blood', 75)])

    // 魔法血液
    create.mixing(Fluid.of('kubejs:magic_blood', 800), [
        Fluid.of('vampirism:blood', 800),
        Fluid.of('starbunclemania:source_fluid', 800),
        '4x ars_nouveau:water_essence',
        '2x minecraft:gold_ingot'
    ]).heated()
    //史诗血液
    create.mixing(Fluid.of('kubejs:epic_blood', 500), [
        Fluid.of('kubejs:magic_blood', 1000),
        Fluid.of('kubejs:pure_blood', 500),
        '1x minecraft:netherite_ingot'
    ]).superheated()

    //吸血鬼之书
    const incomplete_book = 'minecraft:book'
    create.sequenced_assembly('vampirism:vampire_book', 'minecraft:book',
        [
            create.deploying(incomplete_book, [incomplete_book, 'vampirism:vampire_fang']),
            create.filling(incomplete_book, [incomplete_book, Fluid.of('kubejs:pure_blood', 400)]),
            create.deploying(incomplete_book, [incomplete_book, 'vampirism:vampire_fang'])
        ]
    ).transitionalItem(incomplete_book)
        .loops(3)
})

//粉碎轮杀死生物向下方工作盆填充血
// 辅助函数：检测粉碎轮
function isCrushingDamage(targetEntity) {
    if (!targetEntity || typeof targetEntity.x === 'undefined' || typeof targetEntity.y === 'undefined' || typeof targetEntity.z === 'undefined') {
        return false;
    }

    for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
            for (let dz = -1; dz <= 1; dz++) {
                if (targetEntity.level.getBlock(
                    Math.floor(targetEntity.x) + dx,
                    Math.floor(targetEntity.y) + dy,
                    Math.floor(targetEntity.z) + dz
                ) && targetEntity.level.getBlock(
                    Math.floor(targetEntity.x) + dx,
                    Math.floor(targetEntity.y) + dy,
                    Math.floor(targetEntity.z) + dz
                ).id && targetEntity.level.getBlock(
                    Math.floor(targetEntity.x) + dx,
                    Math.floor(targetEntity.y) + dy,
                    Math.floor(targetEntity.z) + dz
                ).id.includes('create:crushing_wheel')) {
                    return true;
                }
            }
        }
    }

    if (targetEntity.getLastDamageSource()) {
        let dmgType = targetEntity.getLastDamageSource().getType();
        if (dmgType && dmgType.includes('create') && dmgType.includes('crush')) {
            return true;
        }
    }

    return false;
}
//生物列表
const BLOOD_MOBS = [
    'minecraft:player',
    'minecraft:cow',
    'minecraft:sheep',
    'minecraft:pig',
    'minecraft:fox',
    'minecraft:chicken',
    'minecraft:goat',
    'minecraft:mooshroom',
    'minecraft:ocelot',
    'minecraft:rabbit',
    'minecraft:villager',
    'minecraft:trader_llama',
    'minecraft:vindicator',
    'minecraft:wandering_trader',
    'minecraft:witch',
    'guardvillagers:guard',
    'vampirism:vampire_hunter',
    'vampirism:hunter_trainer',
    'vampirism:vampire',
    'takesapillage:archer',
    'takesapillage:skirmisher',
    'alexsmobs:gazelle',
    'alexsmobs:gorilla',
    'alexsmobs:capuchin_monkey',
    'alexsmobs:raccoon',
    'alexsmobs:shoebill',
    'alexsmobs:tasmanian_devil',
    'alexsmobs:seagull',
    'alexsmobs:jerboa',
    'alexsmobs:skunk',
    'touhou_little_maid:maid'
];

// 实体死亡事件
EntityEvents.death(BLOOD_MOBS, function (deathEvent) {
    if (!deathEvent || !deathEvent.entity) {
        return;
    }
    if (!isCrushingDamage(deathEvent.entity)) {
        return;
    }
    if (!deathEvent.entity.level) {
        return;
    }
    // 检查工作盆
    if (!deathEvent.entity.level.getBlock(
        Math.floor(deathEvent.entity.x),
        Math.floor(deathEvent.entity.y) - 1,
        Math.floor(deathEvent.entity.z)
    )) {
        return;
    }
    if (deathEvent.entity.level.getBlock(
        Math.floor(deathEvent.entity.x),
        Math.floor(deathEvent.entity.y) - 1,
        Math.floor(deathEvent.entity.z)
    ).id !== 'create:basin') {
        return;
    }
    // 直接执行/data merge block指令
    deathEvent.server.runCommandSilent(`data merge block ${Math.floor(deathEvent.entity.x)} ${Math.floor(deathEvent.entity.y) - 1} ${Math.floor(deathEvent.entity.z)} {InputTanks:[{Level:{Speed:0.25f,Target:2.0f,Value:0.2f},TankContent:{Fluid:{amount:4000,id:"vampirism:blood"}}}]}`);
});

// ============================================
// 武器强化系统 - 统一配置
// stages: 强化阶段数组，按EnhanceCount区间配置
//   - maxCount: 该阶段最大EnhanceCount（包含）
//   - fluid: 所需流体名称
//   - bloodCost: 每次强化消耗流体量(mb)
// damagePerEnhance: 每次强化增加的攻击伤害(在startup_scripts中配置)
// ============================================

const ENHANCE_CONFIG = {
    'vampirism:heart_striker_normal': {
        stages: [
            { maxCount: 30, fluid: 'vampirism:blood', bloodCost: 500 },      // 1-30次: 普通血液
            { maxCount: 60, fluid: 'kubejs:pure_blood', bloodCost: 250 },    // 31-60次: 纯净血液
            { maxCount: 100, fluid: 'kubejs:pure_blood', bloodCost: 500 }      // 61-100次: 大量普通血液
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
            { maxCount: 1000, fluid: 'kubejs:epic_blood', bloodCost: 1000 }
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
            { maxCount: 1000, fluid: 'kubejs:epic_blood', bloodCost: 1000 }
        ]
    },
};

// 根据当前EnhanceCount获取对应阶段的配置
function getStageConfig(itemConfig, currentEnhance) {
    let stage, i;
    for (i = 0; i < itemConfig.stages.length; i++) {
        stage = itemConfig.stages[i];
        if (currentEnhance < stage.maxCount) {
            return stage;
        }
    }
    // 如果超过所有阶段，返回最后一个阶段
    return itemConfig.stages[itemConfig.stages.length - 1];
}

// 获取最大强化次数（最后一个阶段的maxCount）
function getMaxEnhance(itemConfig) {
    return itemConfig.stages[itemConfig.stages.length - 1].maxCount;
}

// 存储待检测的 pedestal 坐标（持久化）
const TRACKED_PEDESTALS = [];
// 存储每个 pedestal 的处理计时器
const PEDESTAL_TIMERS = {};
// 存储每个 pedestal 的状态（是否条件满足）
const PEDESTAL_STATES = {};

// 粒子渲染辅助函数
function spawnParticleRing(server, dimension, x, y, z, particleType, count, spread) {
    // 在pedestal上方渲染一圈粒子
    let angle, px, pz, i, command, cosVal, sinVal;
    const PI = 3.14159265359;
    spread = spread || 0;
    for (i = 0; i < count; i++) {
        angle = (i / count) * PI * 2;
        cosVal = Math.cos(angle);
        sinVal = Math.sin(angle);
        px = x + 0.5 + cosVal * 0.8;
        pz = z + 0.5 + sinVal * 0.8;
        command = 'execute in ' + dimension + ' run particle ' + particleType + ' ' + px + ' ' + (y + 1.2) + ' ' + pz + ' ' + spread + ' ' + spread + ' ' + spread + ' 0.01 1';
        server.runCommandSilent(command);
    }
}

// 强化完成时渲染爆发粒子
function spawnEnhanceParticles(server, dimension, x, y, z, enhanceCount) {
    let ringCount, i, angle, px, pz, command;
    const PI = 3.14159265359;
    // 根据强化次数增加粒子数量
    ringCount = Math.min(3 + Math.floor(enhanceCount / 10), 8);
    for (i = 0; i < ringCount * 8; i++) {
        angle = (i / (ringCount * 8)) * PI * 2;
        px = x + 0.5 + Math.cos(angle) * 0.8;
        pz = z + 0.5 + Math.sin(angle) * 0.8;
        command = 'execute in ' + dimension + ' run particle dust{color:[1.0,0.2,0.2],scale:1.0} ' + px + ' ' + (y + 1.2 + Math.random() * 0.5) + ' ' + pz + ' 0.2 0.2 0.2 0.05 1';
        server.runCommandSilent(command);
    }
}

// 右键点击事件 - 仅记录坐标（无论是否有物品）
BlockEvents.rightClicked('vampirism:blood_pedestal', event => {
    let block, player, level, px, py, pz, posKey, existingIndex;
    let i, tracked;

    block = event.block;
    player = event.player;
    level = event.level;

    px = block.x;
    py = block.y;
    pz = block.z;
    posKey = level.dimension + ':' + px + ',' + py + ',' + pz;

    // 检查是否已存在该坐标
    existingIndex = -1;
    for (i = 0; i < TRACKED_PEDESTALS.length; i++) {
        tracked = TRACKED_PEDESTALS[i];
        if (tracked.dimension === level.dimension &&
            tracked.x === px &&
            tracked.y === py &&
            tracked.z === pz) {
            existingIndex = i;
            break;
        }
    }

    if (existingIndex >= 0) {
        // 已存在，重置计时器
        PEDESTAL_TIMERS[posKey] = 0;
    } else {
        // 新增记录
        TRACKED_PEDESTALS.push({
            x: px,
            y: py,
            z: pz,
            dimension: level.dimension
        });
        PEDESTAL_TIMERS[posKey] = 0;
        player.tell('§7已记录该"血之基座"，可用于强化吸血鬼之剑。灰色粒子表示条件未满足，红色粒子表示强化中');
    }
});

// ============================================
// 武器强化系统 - 每秒检测逻辑
// 结构要求: blood_pedestal -> create:basin -> create:blaze_burner(超级加热)
// 强化条件: basin中有足够血液, blaze_burner的fuelLevel=2
// 强化效果: 每10秒消耗配置血液量, EnhanceCount+1
// ============================================

// 每秒检测事件 - 处理所有持久化坐标
LevelEvents.tick(event => {
    // 每20tick(1秒)执行一次检测
    if (event.server && event.server.tickCount % 20 !== 0) {
        return;
    }

    // 变量声明
    let level, i, tracked, px, py, pz, posKey;
    let block, basinBlock, burnerBlock;
    let burnerBlockObj, basinBlockObj, basinBE;
    let basinNbt, tank0, bloodAmount, newAmount;
    let enhanceCount, nbtCommand, itemConfig, stageConfig;
    let shouldRemove, conditionsMet;
    let currentEnhance;
    let blockEntity, nbtData, itemData, itemId;

    level = event.level;
    if (!level) return;

    // 遍历所有已注册的pedestal坐标
    for (i = TRACKED_PEDESTALS.length - 1; i >= 0; i--) {
        tracked = TRACKED_PEDESTALS[i];

        // 跳过不同维度的坐标
        if (tracked.dimension !== level.dimension) {
            continue;
        }

        px = tracked.x;
        py = tracked.y;
        pz = tracked.z;
        posKey = tracked.dimension + ':' + px + ',' + py + ',' + pz;

        shouldRemove = false;
        conditionsMet = false;

        // 步骤1: 检查方块是否仍为blood_pedestal
        block = level.getBlock(px, py, pz);
        if (!block || block.id !== 'vampirism:blood_pedestal') {
            shouldRemove = true;
            spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[0.5,0.5,0.5],scale:1.0}', 8);
            if (shouldRemove) {
                TRACKED_PEDESTALS.splice(i, 1);
                delete PEDESTAL_TIMERS[posKey];
                delete PEDESTAL_STATES[posKey];
            }
            continue;
        }

        // 步骤2: 获取pedestal中的物品
        // KubeJS 7: 使用 block.getEntityData() 获取方块实体NBT（内部调用 saveWithoutMetadata）
        blockEntity = block.entity;
        if (!blockEntity) {
            spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[0.5,0.5,0.5],scale:1.0}', 8);
            continue;
        }

        // KubeJS 7 正确API: block.getEntityData() 返回 CompoundTag
        nbtData = block.getEntityData();

        if (!nbtData || nbtData.isEmpty()) {
            spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[0.5,0.5,0.5],scale:1.0}', 8);
            continue;
        }

        // 检查物品是否在强化配置中 - 使用 CompoundTag API
        itemData = nbtData.getCompound('item');
        if (itemData.isEmpty() || !itemData.contains('id')) {
            spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[0.5,0.5,0.5],scale:1.0}', 8);
            continue;
        }

        itemId = itemData.getString('id');
        itemConfig = ENHANCE_CONFIG[itemId];
        if (!itemConfig) {
            spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[0.5,0.5,0.5],scale:1.0}', 8);
            continue;
        }

        //检测正下方是否有create:basin
        basinBlock = level.getBlock(px, py - 1, pz);
        if (!basinBlock || basinBlock.id !== 'create:basin') {
            spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[0.5,0.5,0.5],scale:1.0}', 8);
            continue;
        }

        // 检测basin正下方是否有create:blaze_burner
        burnerBlock = level.getBlock(px, py - 2, pz);
        if (!burnerBlock || burnerBlock.id !== 'create:blaze_burner') {
            spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[0.5,0.5,0.5],scale:1.0}', 8);
            continue;
        }

        // 检查blaze_burner是否正在超级加热 (检测方块状态 blaze = seething)
        burnerBlockObj = burnerBlock; // 复用已获取的方块引用

        // 获取方块状态中的blaze属性 - 使用 KubeJS properties map
        let blazeState = null;
        try {
            let props = burnerBlockObj.properties;
            if (props) {
                blazeState = '' + props.get('blaze');
            }
        } catch (e1) {
            // fallback: 尝试 getProperties()
            try {
                let propsMap = burnerBlockObj.getProperties ? burnerBlockObj.getProperties() : null;
                if (propsMap) {
                    blazeState = '' + propsMap.blaze;
                }
            } catch (e2) {
                blazeState = null;
            }
        }

        // 检查是否为seething状态
        if (blazeState !== 'seething') {
            spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[0.5,0.5,0.5],scale:1.0}', 8);
            continue;
        }

        // 检测basin中的流体
        basinBlockObj = basinBlock; // 复用已获取的方块引用
        if (!basinBlockObj) {
            spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[0.5,0.5,0.5],scale:1.0}', 8);
            continue;
        }

        basinBE = basinBlockObj.entity;
        if (!basinBE) {
            spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[0.5,0.5,0.5],scale:1.0}', 8);
            continue;
        }

        // KubeJS 7 正确API: block.getEntityData() 返回 CompoundTag
        basinNbt = basinBlockObj.getEntityData();

        if (!basinNbt || basinNbt.isEmpty() || !basinNbt.contains('InputTanks')) {
            spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[0.5,0.5,0.5],scale:1.0}', 8);
            continue;
        }

        // CompoundTag API: getList(key, tagType) - 10 = CompoundTag type
        let inputTanks = basinNbt.getList('InputTanks', 10);
        if (!inputTanks || inputTanks.size() === 0) {
            spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[0.5,0.5,0.5],scale:1.0}', 8);
            continue;
        }

        tank0 = inputTanks.getCompound(0);
        let tankContent = tank0.getCompound('TankContent');
        if (tankContent.isEmpty()) {
            spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[0.5,0.5,0.5],scale:1.0}', 8);
            continue;
        }

        let fluidTag = tankContent.getCompound('Fluid');
        let fluidId = fluidTag.isEmpty() ? '' : fluidTag.getString('id');
        bloodAmount = fluidTag.isEmpty() ? 0 : fluidTag.getInt('amount');

        // 检查是否已达到强化上限 (1.21.1: components."minecraft:custom_data")
        // 使用 CompoundTag API 逐层访问
        let componentsTag = itemData.getCompound('components');
        let customDataTag = componentsTag.getCompound('minecraft:custom_data');
        currentEnhance = customDataTag.isEmpty() ? 0 : customDataTag.getInt('EnhanceCount');
        if (currentEnhance >= getMaxEnhance(itemConfig)) {
            spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[0.5,0.5,0.5],scale:1.0}', 8);
            continue;
        }

        // 获取当前阶段配置
        stageConfig = getStageConfig(itemConfig, currentEnhance);

        // 检测basin中是否有当前阶段所需的流体
        if (!fluidId || fluidId !== stageConfig.fluid) {
            spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[0.5,0.5,0.5],scale:1.0}', 8);
            continue;
        }

        if (bloodAmount < stageConfig.bloodCost) {
            spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[0.5,0.5,0.5],scale:1.0}', 8);
            continue;
        }

        // 所有条件满足 - 渲染红色粒子
        conditionsMet = true;
        spawnParticleRing(level.server, tracked.dimension, px, py, pz, 'dust{color:[1.0,0.0,0.0],scale:1.0}', 12, 0.1);

        // 计时器逻辑 - 每10秒执行一次强化
        if (!PEDESTAL_TIMERS[posKey]) {
            PEDESTAL_TIMERS[posKey] = 0;
        }

        PEDESTAL_TIMERS[posKey]++;

        if (PEDESTAL_TIMERS[posKey] < 10) {
            PEDESTAL_STATES[posKey] = conditionsMet;
            continue;
        }

        // 重置计时器
        PEDESTAL_TIMERS[posKey] = 0;

        // 执行强化 - 消耗当前阶段配置的流体量
        newAmount = bloodAmount - stageConfig.bloodCost;
        level.server.runCommandSilent('data merge block ' + px + ' ' + (py - 1) + ' ' + pz + ' {InputTanks:[{Level:{Speed:0.25f,Target:1.0f,Value:0.5f},TankContent:{Fluid:{amount:' + newAmount + ',id:"' + stageConfig.fluid + '"}}}]}');

        //更新物品EnhanceCount (属性由startup_scripts中的ItemAttributeModifierEvent动态计算)
        enhanceCount = currentEnhance + 1;
        nbtCommand = '{item:{components:{"minecraft:custom_data":{EnhanceCount:' + enhanceCount + '}}}}';
        level.server.runCommandSilent('data merge block ' + px + ' ' + py + ' ' + pz + ' ' + nbtCommand);

        // 强化完成 - 渲染爆发粒子
        spawnEnhanceParticles(level.server, tracked.dimension, px, py, pz, enhanceCount);

        // 更新状态记录
        PEDESTAL_STATES[posKey] = conditionsMet;
    }
});


