/**
 * 获取玩家阵营
 * 通过检查玩家NBT数据中的阵营信息
 * @param {Internal.Player} player - 玩家实体
 * @returns {string} - 返回阵营字母：'v'=吸血鬼, 'h'=猎人, 'w'=狼人, 'n'=人类
 */
function getPlayerVampirism(player) {
  var nbt, attachments, factionHandler, faction;
  if (!player) {
    return 'n';
  }
  nbt = player.nbt;
  if (!nbt) {
    return 'n';
  }
  attachments = nbt.get('neoforge:attachments');
  if (!attachments) {
    return 'n';
  }
  factionHandler = attachments.get('vampirism:faction_player_handler');
  if (!factionHandler) {
    return 'n';
  }
  faction = factionHandler.getString('faction');
  if (faction === 'vampirism:vampire') {
    return 'v';
  } else if (faction === 'vampirism:hunter') {
    return 'h';
  } else if (faction === 'werewolves:werewolf') {
    return 'w';
  } else {
    return 'n';
  }
}

/**
 * 安全检查Curios饰品是否装备
 * 解决玩家死亡/登录时Curios库存未初始化的问题
 * @param {Internal.Player} player - 玩家实体
 * @param {string} itemId - 饰品物品ID
 * @returns {boolean} - 是否装备该饰品
 */
function safeIsCuriosEquipped(player, itemId) {
  try {
    return player.isCuriosEquipped(itemId);
  } catch (e) {
    return false;
  }
}

/**
 * 检查玩家NBT数据中的等级信息获取血族传说等级
 * @param {Internal.Player} player - 玩家实体
 * @returns {number} - 返回等级，如果无法获取则返回0
 */
function getPlayervampirismLevel(player) {
  var nbt, attachments, factionHandler, Level;
  if (!player) {
    return 0;
  }
  nbt = player.nbt;
  if (!nbt) {
    return 0;
  }
  attachments = nbt.get('neoforge:attachments');
  if (!attachments) {
    return 0;
  }
  factionHandler = attachments.get('vampirism:faction_player_handler');
  if (!factionHandler) {
    return 0;
  }
  Level = factionHandler.getInt('level');
  return Level;
}


/**
 * 检查玩家NBT数据中的血族传说领主等级信息
 * @param {Internal.Player} player - 玩家实体
 * @returns {number} - 返回领主等级，如果无法获取则返回0
 */
function getPlayerLordLevel(player) {
  var nbt, attachments, factionHandler, lordLevel;
  if (!player) {
    return 0;
  }
  nbt = player.nbt;
  if (!nbt) {
    return 0;
  }
  attachments = nbt.get('neoforge:attachments');
  if (!attachments) {
    return 0;
  }
  factionHandler = attachments.get('vampirism:faction_player_handler');
  if (!factionHandler) {
    return 0;
  }
  lordLevel = factionHandler.getInt('lord_level');
  return lordLevel;
}

ItemEvents.rightClicked(event => {
  if (event.item.id === 'baiyin:enddragon_cube') {
    const player = event.player;
    const faction = getPlayerVampirism(player);
    const lordLevel = getPlayerLordLevel(player);
    const vampirismlevel = getPlayervampirismLevel(player)
    player.tell("baiyin:awa,你发现了个彩蛋！这是一个小功能，能检测玩家阵营以及等级。这是个1.2.0版本所有额外等级内容的核心前置哦")
    if (faction === "v") {
      player.tell('§4你的阵营是：吸血鬼');
    } else if (faction === 'h') {
      player.tell('§b你的阵营是：猎人');
    } else if (faction === 'w') {
      player.tell('§3你的阵营是：狼人');
    } else {
      player.tell('§a你的阵营是：人类');
    }
    player.tell('当前等级：' + vampirismlevel)
    player.tell('你的领主等级是：' + lordLevel);
  }
})

ServerEvents.recipes(event => {

  event.shaped("baiyin:raffle_ticket_common", [
    'AAA',
    'AAA',
    'AAA'
  ], {
    A: 'baiyin:raffle_ticket_fragment'
  });
  event.shaped("baiyin:raffle_ticket_rare", [
    'AAA',
    'AAA',
    'AAA'
  ], {
    A: 'baiyin:raffle_ticket_common'
  });
  event.shaped("baiyin:raffle_ticket_epic", [
    'AAA',
    'AAA',
    'AAA'
  ], {
    A: 'baiyin:raffle_ticket_rare'
  });

  const { create } = event.recipes
  event.shapeless('8x baiyin:raffle_ticket_common', ['baiyin:raffle_ticket_rare'])
  event.shapeless('8x baiyin:raffle_ticket_rare', ['baiyin:raffle_ticket_epic'])
  event.shapeless('4x baiyin:raffle_ticket_epic', ['baiyin:raffle_ticket_legendary'])

  const { ars_nouveau } = event.recipes

  ars_nouveau.enchanting_apparatus(
    [
      'ars_elemental:anima_essence',
      'ars_nouveau:bastion_pod',
      'alexsmobs:cockroach_wing',
      'alexsmobs:mosquito_larva'
    ],
    'minecraft:glass_bottle',
    'baiyin:insecticide',
    500
  )
  ars_nouveau.enchanting_apparatus(
    [
      'minecraft:golden_apple',
      'ars_nouveau:bastion_pod',
      'alexsmobs:cockroach_ootheca',
      'alexsmobs:maggot'
    ],
    'minecraft:glass_bottle',
    'baiyin:purifier',
    500
  )
  create.mechanical_crafting('baiyin:clock_component',
    [
      "  A  ",
      " ABA ",
      "ACDEA",
      " ABA ",
      "  A  "
    ],
    {
      A: "rainbowcompound:polished_ender_quartz",
      B: 'rainbowcompound:rainbow_compound',
      C: 'rainbowcompound:radiance_mechanism',
      D: 'baiyin:damaged_clock_component',
      E: 'rainbowcompound:shadow_mechanism'
    }
  )
  create.mechanical_crafting('baiyin:empty_end_container',
    [
      "  ABA  ",
      " CADAC ",
      " E   E ",
      "E     E",
      "E     E",
      " EEEEE "
    ],
    {
      A: 'ars_nouveau:source_gem_block',
      B: 'starbunclemania:source_condenser',
      C: 'minecraft:amethyst_cluster',
      D: 'minecraft:nether_star',
      E: 'betterend:crystal_shards'
    }
  )

  create.mechanical_crafting('baiyin:heaven_ring',
    [
      "  ABB ",
      " CDCEB",
      "C  DCB",
      "C   DF",
      "C   C ",
      " CCC  "
    ],
    {
      A: 'aether:bronze_dungeon_key',
      B: 'l2complements:life_essence',
      C: 'l2complements:poseidite_ingot',
      D: 'create:polished_rose_quartz',
      E: 'aether:gold_dungeon_key',
      F: 'aether:silver_dungeon_key'
    }
  )

  create.mechanical_crafting('baiyin:end_wings',
    [
      "  A   A  ",
      " ABACABA ",
      " ABDEDBA ",
      "ABBFGFBBA",
      " ABAHABA ",
      "  A   A  "
    ],
    {
      A: 'ends_delight:dragon_tooth',
      B: 'l2complements:sun_membrane',
      C: 'l2complements:space_shard',
      D: 'minecraft:nether_star',
      E: 'baiyin:gloomy_wings',
      F: 'l2complements:force_field',
      G: 'baiyin:enddragon_cube',
      H: 'vampirism:mother_core'
    }
  )
  ars_nouveau.enchanting_apparatus(
    [
      'baiyin:clock_component',
      'minecraft:netherite_block',
      'vampirism:pure_blood_4',
      'vampirism:altar_infusion'
    ],
    'baiyin:watch_core',
    'baiyin:vampire_watch',
    9999
  )
  ars_nouveau.enchanting_apparatus(
    [
      'baiyin:clock_component',
      'werewolves:stone_altar',
      'werewolves:werewolf_tooth',
      'minecraft:netherite_block'
    ],
    'baiyin:watch_core',
    'baiyin:werewolf_watch',
    9999
  )
  ars_nouveau.enchanting_apparatus(
    [
      'baiyin:clock_component',
      'vampirism:hunter_table',
      'vampirism:holy_water_bottle_normal',
      'minecraft:netherite_block'
    ],
    'baiyin:watch_core',
    'baiyin:hunter_watch',
    9999
  )
  ars_nouveau.enchanting_apparatus(
    [
      'baiyin:clock_component',
      'vampirism:altar_cleansing',
      'vampirism:human_heart',
      'minecraft:netherite_block'
    ],
    'baiyin:watch_core',
    'baiyin:human_watch',
    5000
  )
  ars_nouveau.enchanting_apparatus(
    [
      'baiyin:human_watch',
      'baiyin:hunter_watch',
      'baiyin:werewolf_watch',
      'baiyin:vampire_watch'
    ],
    'baiyin:thoughts_on_starrysky',
    'baiyin:final_watch',
    9999
  )
  ars_nouveau.enchanting_apparatus(
    [
      'l2complements:sun_membrane',
      'baiyin:end_container',
      'aeronautics:end_stone_powder',
      'l2complements:force_field',
      'l2complements:space_shard',
      'l2complements:soul_flame',
      'l2complements:resonant_feather',
      'minecraft:nether_star'
    ],
    'baiyin:enddragon_cube',
    'baiyin:incompleted_endgun',
    9999
  )
  ars_nouveau.enchanting_apparatus(
    [
      'minecraft:rose_bush',
      'biomesoplenty:rose',
      'vampirism:human_heart',
      'biomesoplenty:rose',
      'ars_nouveau:earth_essence',
      'biomesoplenty:rose',
      'vampirism:human_heart',
      'biomesoplenty:rose'
    ],
    'ars_nouveau:blank_parchment',
    'baiyin:rose_invitation',
    2000
  )
  ars_nouveau.enchanting_apparatus(
    [
      'vampirism:human_heart',
      'vampirism:pure_blood_0',
      'minecraft:phantom_membrane',
      'vampirism:pure_blood_0',
      'vampirism:human_heart',
      'vampirism:pure_blood_0',
      'minecraft:phantom_membrane',
      'vampirism:pure_blood_0'
    ],
    'rainbowcompound:obsidianite_elytra',
    'baiyin:fragile_wings',
    2000
  )
  event.remove({ id: 'codce:gun/enddragon' })
  const incompleted_endgun = 'baiyin:incompleted_endgun'
  create.sequenced_assembly(
    [Item.of('tacz:modern_kinetic_gun[minecraft:custom_data={ArsArmsIsArsMode:0,GunCurrentAmmoCount:40,GunFireMode:"AUTO",GunId:"codce:enddragon"}]')],
    'baiyin:incompleted_endgun',
    [
      create.deploying(incompleted_endgun, [incompleted_endgun, 'ends_delight:dragon_tooth']),
      create.deploying(incompleted_endgun, [incompleted_endgun, 'minecraft:netherite_ingot']),
      create.deploying(incompleted_endgun, [incompleted_endgun, 'create:refined_radiance']),
      create.deploying(incompleted_endgun, [incompleted_endgun, 'create:shadow_steel']),
      create.filling(incompleted_endgun, [incompleted_endgun, Fluid.of('create_dragons_plus:dragon_breath', 250)])
    ]
  ).transitionalItem(incompleted_endgun)
    .loops(64)

  const incompleted_bloodyring = 'ars_nouveau:ring_of_greater_discount'
  create.sequenced_assembly(
    'baiyin:bloody_ring', 'ars_nouveau:ring_of_greater_discount',
    [
      create.deploying(incompleted_bloodyring, [incompleted_bloodyring, 'vampirism:vampire_orchid']),
      create.deploying(incompleted_bloodyring, [incompleted_bloodyring, 'vampirism:vampire_clothing_crown']),
      create.filling(incompleted_bloodyring, [incompleted_bloodyring, Fluid.of('kubejs:pure_blood', 250)])
    ]
  ).transitionalItem(incompleted_bloodyring)
    .loops(5)

  // 血液水晶系列配方 - 用紫水晶簇注液获得
  create.filling('baiyin:blood_crystal', ['minecraft:amethyst_cluster', Fluid.of('vampirism:blood', 1000)])
  create.filling('baiyin:pure_blood_crystal', ['baiyin:blood_crystal', Fluid.of('kubejs:pure_blood', 500)])
  create.filling('baiyin:magic_blood_crystal', ['baiyin:pure_blood_crystal', Fluid.of('kubejs:magic_blood', 500)])
  create.filling('baiyin:epic_blood_crystal', ['baiyin:magic_blood_crystal', Fluid.of('kubejs:epic_blood', 500)])

})
//末影容器功能
ItemEvents.entityInteracted(event => {
  if (!event.target || event.target.type !== 'minecraft:ender_dragon') return;
  if (event.player.getOffHandItem().id !== 'baiyin:enddragon_cube') return;
  if (event.item.id !== 'baiyin:empty_end_container') return;


  event.player.mainHandItem.shrink(1)
  const playerId = event.player.username;
  event.server.runCommandSilent(`/give ${playerId} baiyin:end_container 1`);
  event.player.tell('§d空的末影容器已吸收末影龙的灵魂！');
  event.player.tell('§d无数岁月过去，末影龙终于今日得到解脱。末影龙的灵魂已被你超度，末影容器中有一些强大的力量残留')
})
//蔷薇诗饰品功能
PlayerEvents.tick(event => {
  const playerId = event.player.username;
  const overworld = event.server.getLevel('minecraft:overworld');
  if (!overworld) return;
  const roseTime = overworld.dayTime();
  if (roseTime % 24000 === 40) {
    if (safeIsCuriosEquipped(event.player, 'baiyin:rose_invitation')) {
      event.server.runCommandSilent(`/loot give ${playerId} loot baiyin:chests/rose_invitation`);
      event.server.runCommandSilent(`execute at ${playerId} run playsound minecraft:block.note_block.bell block ${playerId} ~ ~ ~ 1 1.5`)
      event.player.tell('§a晨曦初绽，蔷薇诗为你献上异界馈赠！')
    }
  }
})
//猩红戒指饰品功能
EntityEvents.death(event => {
  if (!event.source || !event.source.player) return;
  const player = event.source.player;
  // 是否装备猩红戒指
  if (!safeIsCuriosEquipped(player, 'baiyin:bloody_ring')) return;
  // 玩家所在维度
  const playerDimension = player.level.dimension;
  // 如果在主世界，需要检测夜晚时间
  if (playerDimension === 'minecraft:overworld') {
    const overworld = event.server.getLevel('minecraft:overworld');
    if (!overworld) return;

    // 检查世界时间是否在夜晚（13800-22200）
    const worldTime = overworld.dayTime() % 24000;
    if (worldTime < 13000 || worldTime > 23900) return;
  }
  // 获取玩家击杀计数
  let killCount = player.getPersistentData().getInt('bloodyRingKills') || 0;
  killCount++;
  if (killCount >= 5) {
    // 重置计数器
    player.getPersistentData().putInt('bloodyRingKills', 0);
    // 执行命令
    const playerId = player.username;
    event.server.runCommandSilent(`/effect give ${playerId} minecraft:regeneration 20 1 true`);
    event.server.runCommandSilent(`/vampirism bloodBar fill ${playerId}`);
    event.server.runCommandSilent(`/effect give ${playerId} minecraft:strength 20 1 true`)
    player.tell('§c猩红戒指的力量已触发！');
  } else {
    // 更新击杀计数
    player.getPersistentData().putInt('bloodyRingKills', killCount);
  }
});

//黯息之翼飞行功能
PlayerEvents.tick(event => {
  const player = event.player;
  const abilities = player.getAbilities();
  const hasWings = safeIsCuriosEquipped(player, 'baiyin:gloomy_wings');
  const hasEndWings = safeIsCuriosEquipped(player, 'baiyin:end_wings');
  const duration = 3;
  const overworld = event.server.getLevel('minecraft:overworld');
  const worldTime = overworld.dayTime() % 24000;
  const playerId = player.username;

  // 定义标记：记录是否已经执行过脱下翅膀的取消飞行操作
  const hasRemovedWingFlight = 'wings_removed';
  //装备了翅膀，给予飞行能力
  if (hasWings || hasEndWings) {
    // 装备翅膀时，清除「已取消飞行」的标记（下次脱下时可重新触发）
    player.persistentData.remove(hasRemovedWingFlight);

    if (!abilities.mayfly) {
      abilities.mayfly = true;
      event.player.onUpdateAbilities();
    }
  }
  //未装备翅膀 + 不是创造/旁观 + 未执行过取消操作 → 仅执行一次取消飞行
  else if (!player.isCreative() && !player.isSpectator() && !player.persistentData.getBoolean(hasRemovedWingFlight)) {
    if (abilities.mayfly) {
      abilities.mayfly = false;
      abilities.flying = false;
      event.player.onUpdateAbilities();

      // 标记：已执行过取消飞行，后续tick不再检测
      player.persistentData.putBoolean(hasRemovedWingFlight, true);
    }
  }

  //奇异饰品伞防晒
  if (player.getMainHandItem() === 'artifacts:umbrella' || player.getOffHandItem() === 'artifacts:umbrella') {
    if (!player.hasEffect('vampirism:sunscreen')) {
      event.server.runCommandSilent(`/effect give ${playerId} vampirism:sunscreen 3 5`)
    }
  }

  const activeEffects = player.getActiveEffects();
  // 收集所有负面效果
  const negativeEffects = [];
  activeEffects.forEach(function (effectObj) {
    var mobEffect;
    var effectHolder;
    if (typeof effectObj.getEffect === 'function') {
      // MobEffectInstance
      effectHolder = effectObj.getEffect();
      mobEffect = effectHolder.value();
    } else if (typeof effectObj.value === 'function') {
      // Holder<MobEffect>
      effectHolder = effectObj;
      mobEffect = effectObj.value();
    } else {
      return;
    }
    if (mobEffect && !mobEffect.isBeneficial()) {
      negativeEffects.push(effectHolder);
    }
  });
  //天眷秘戒净化功能
  if (safeIsCuriosEquipped(player, "baiyin:heaven_ring")) {
    negativeEffects.forEach(negativeEffect => {
      player.removeEffect(negativeEffect);
    })
  }

  //终末之翼功能
  if (hasEndWings) {
    // 移除所有负面效果
    negativeEffects.forEach(negativeEffect => {
      player.removeEffect(negativeEffect);
    });

    if (player.level.dimension === 'minecraft:overworld') {

      // 白天：0-12000，夜晚：12000-24000
      if (worldTime >= 0 && worldTime < 12000) {
        // 白天效果：力量Ⅱ、生命恢复Ⅱ、急迫Ⅱ、饱和
        // 只在没有效果时才赋予
        if (!player.hasEffect('minecraft:strength')) {
          event.server.runCommandSilent(`/effect give ${playerId} minecraft:strength ${duration * 20} 1 true`);
        }
        if (!player.hasEffect('minecraft:regeneration')) {
          event.server.runCommandSilent(`/effect give ${playerId} minecraft:regeneration ${duration * 20} 1 true`);
        }
        if (!player.hasEffect('minecraft:haste')) {
          event.server.runCommandSilent(`/effect give ${playerId} minecraft:haste ${duration * 20} 1 true`);
        }
        if (!player.hasEffect('minecraft:saturation')) {
          event.server.runCommandSilent(`/effect give ${playerId} minecraft:saturation ${duration * 60} 0 true`);
          event.server.runCommandSilent(`/vampirism bloodBar fill ${playerId}`);
        }
      } else {
        // 夜晚效果：力量Ⅲ、生命恢复Ⅱ、急迫Ⅱ、魔力再生Ⅱ
        if (!player.hasEffect('minecraft:strength')) {
          event.server.runCommandSilent(`/effect give ${playerId} minecraft:strength ${duration * 20} 2 true`);
        }
        if (!player.hasEffect('minecraft:regeneration')) {
          event.server.runCommandSilent(`/effect give ${playerId} minecraft:regeneration ${duration * 20} 1 true`);
        }
        if (!player.hasEffect('minecraft:haste')) {
          event.server.runCommandSilent(`/effect give ${playerId} minecraft:haste ${duration * 20} 1 true`);
        }
        if (!player.hasEffect('ars_nouveau:mana_regen')) {
          event.server.runCommandSilent(`/effect give ${playerId} ars_nouveau:mana_regen ${duration * 20} 1 true`);
        }
      }
    } else {
      // 其他维度：力量Ⅲ、生命恢复Ⅱ、急迫Ⅱ、魔力再生Ⅱ
      if (!player.hasEffect('minecraft:strength')) {
        event.server.runCommandSilent(`/effect give ${playerId} minecraft:strength ${duration * 20} 2 true`);
      }
      if (!player.hasEffect('minecraft:regeneration')) {
        event.server.runCommandSilent(`/effect give ${playerId} minecraft:regeneration ${duration * 20} 1 true`);
      }
      if (!player.hasEffect('minecraft:haste')) {
        event.server.runCommandSilent(`/effect give ${playerId} minecraft:haste ${duration * 20} 1 true`);
      }
      if (!player.hasEffect('ars_nouveau:mana_regen')) {
        event.server.runCommandSilent(`/effect give ${playerId} ars_nouveau:mana_regen ${duration * 20} 1 true`);
      }
    }
  }
});

//史诗血液水晶 - 标记女仆为无限血源（有效期1天，最多叠加7天）
ItemEvents.entityInteracted(event => {
  var entity, entityUUID, serverData, infiniteBloodMaids, foundIndex, i, currentTimestamp, oneDayMs, maxDays, existingItem, remainingDays, newTimestamp, totalDays, daysText;

  if (!event.target || event.target.type !== 'touhou_little_maid:maid') return;
  if (event.item.id !== 'baiyin:epic_blood_crystal') return;

  entity = event.target;
  entityUUID = entity.getStringUuid();

  // 常量定义
  oneDayMs = 24 * 60 * 60 * 1000; // 1天 = 86400000毫秒
  maxDays = 7; // 最大7天

  // 获取服务器持久化数据中的无限血源女仆列表
  serverData = event.server.persistentData;
  try {
    var rawData = serverData.getString('InfiniteBloodMaidsV2');
    infiniteBloodMaids = rawData ? JSON.parse(rawData) : [];
  } catch (e) {
    console.warn('[baiyin] InfiniteBloodMaidsV2 JSON parse failed, resetting: ' + e);
    infiniteBloodMaids = [];
  }

  // 查找是否已存在该女仆
  foundIndex = -1;
  for (i = 0; i < infiniteBloodMaids.length; i++) {
    if (infiniteBloodMaids[i].uuid === entityUUID) {
      foundIndex = i;
      break;
    }
  }

  currentTimestamp = Date.now();

  if (foundIndex === -1) {
    // 新女仆，添加记录（timestamp 代表过期时间 = 当前时间 + 1天）
    infiniteBloodMaids.push({ uuid: entityUUID, timestamp: currentTimestamp + oneDayMs });
    serverData.putString('InfiniteBloodMaidsV2', JSON.stringify(infiniteBloodMaids));
    event.player.tell('女仆已获得无限血值！（§8有效期1天，jade不会显示，但已经成功§r）');
  } else {
    // 已存在，增加1天持续时间
    existingItem = infiniteBloodMaids[foundIndex];
    remainingDays = Math.floor((existingItem.timestamp - currentTimestamp) / oneDayMs);
    if (remainingDays < 0) remainingDays = 0;

    if (remainingDays >= maxDays) {
      // 已达到最大天数
      event.player.tell('§c该女仆已达到最大持续时间（7天），无法继续叠加！');
      return; // 不消耗水晶
    }

    // 增加1天
    newTimestamp = existingItem.timestamp + oneDayMs;
    // 确保不超过最大时间（当前时间 + 7天）
    totalDays = remainingDays + 1;
    if (totalDays > maxDays) {
      newTimestamp = currentTimestamp + maxDays * oneDayMs;
      totalDays = maxDays;
    }

    infiniteBloodMaids[foundIndex].timestamp = newTimestamp;
    serverData.putString('InfiniteBloodMaidsV2', JSON.stringify(infiniteBloodMaids));

    daysText = totalDays === 1 ? '1天' : totalDays + '天';
    event.player.tell('女仆持续时间已延长！（§8当前有效期：' + daysText + '§r）');
  }

  event.item.shrink(1);
});

// 调试指令 - 清除所有记录的无限血源女仆
ServerEvents.commandRegistry(event => {
  var Commands = event.commands;
  event.register(
    Commands.literal('deletebloodmaid')
      .requires(function (source) { return source.hasPermission(2); })
      .executes(function (ctx) {
        var serverData = ctx.getSource().getServer().persistentData;
        var rawData = serverData.getString('InfiniteBloodMaidsV2');
        var count = 0;
        if (rawData) {
          try {
            var list = JSON.parse(rawData);
            count = list.length;
          } catch (e) { }
        }
        serverData.putString('InfiniteBloodMaidsV2', '[]');
        ctx.getSource().sendSuccess(function () {
          return Text.of('§a已清除所有无限血源女仆记录，共 ' + count + ' 条');
        }, true);
        return 1;
      })
  );
});

// ServerTick - 检测标记的女仆并刷新血值
ServerEvents.tick(event => {
  var serverData, infiniteBloodMaids, infiniteBloodMaidsCopy, i, uuidString, entity, dimensionIds, j, level, currentTimestamp, toRemove, k, idx;
  var rawData, allEntities, ei, candidate, VampirismAPI, ext;

  // 每15tick执行一次
  if (event.server.tickCount % 15 !== 0) return;

  // 获取服务器持久化数据中的无限血源女仆列表
  serverData = event.server.persistentData;
  try {
    rawData = serverData.getString('InfiniteBloodMaidsV2');
    infiniteBloodMaids = rawData ? JSON.parse(rawData) : [];
  } catch (e) {
    console.warn('[baiyin] InfiniteBloodMaidsV2 JSON parse failed in tick, resetting: ' + e);
    infiniteBloodMaids = [];
  }
  if (!infiniteBloodMaids || infiniteBloodMaids.length === 0) return;

  // 复制数组以避免遍历过程中修改导致的问题
  infiniteBloodMaidsCopy = [];
  for (i = 0; i < infiniteBloodMaids.length; i++) {
    infiniteBloodMaidsCopy.push(infiniteBloodMaids[i]);
  }

  // 获取当前时间
  currentTimestamp = Date.now();
  toRemove = [];

  // 定义需要遍历的维度
  dimensionIds = ['minecraft:overworld', 'minecraft:the_nether', 'minecraft:the_end', 'twilightforest:twilight_forest'];

  for (i = 0; i < infiniteBloodMaidsCopy.length; i++) {
    // 检查是否过期（当前时间已超过记录的timestamp）
    if (currentTimestamp >= infiniteBloodMaidsCopy[i].timestamp) {
      toRemove.push(infiniteBloodMaidsCopy[i].uuid);
      continue;
    }

    uuidString = infiniteBloodMaidsCopy[i].uuid;

    // 尝试在所有维度中查找该UUID的实体
    entity = null;
    for (j = 0; j < dimensionIds.length; j++) {
      level = event.server.getLevel(dimensionIds[j]);
      if (level) {
        try {
          allEntities = level.getEntities();
          for (ei = 0; ei < allEntities.size(); ei++) {
            candidate = allEntities.get(ei);
            if (candidate.getStringUuid() === uuidString) {
              entity = candidate;
              break;
            }
          }
        } catch (e2) {
          entity = null;
        }
        if (entity) break;
      }
    }

    // 如果实体存在且是女仆，通过 Vampirism API 刷新血值
    if (entity && entity.type === 'touhou_little_maid:maid') {
      try {
        VampirismAPI = Java.loadClass('de.teamlapen.vampirism.api.VampirismAPI');
        ext = VampirismAPI.extendedCreatureVampirism(entity);
        ext.setBlood(20);
        ext.sync();
      } catch (e) {
        // Vampirism API 调用失败时静默忽略
      }
    }
  }

  // 移除过期的记录
  if (toRemove.length > 0) {
    for (k = toRemove.length - 1; k >= 0; k--) {
      for (idx = infiniteBloodMaids.length - 1; idx >= 0; idx--) {
        if (infiniteBloodMaids[idx].uuid === toRemove[k]) {
          infiniteBloodMaids.splice(idx, 1);
          break;
        }
      }
    }
    serverData.putString('InfiniteBloodMaidsV2', JSON.stringify(infiniteBloodMaids));
  }
});