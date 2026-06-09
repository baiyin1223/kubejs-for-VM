// TODO: 需实测确认 ars_nouveau / ars_elemental 模组在 1.21.1 中的 ID 是否变更
ServerEvents.recipes(event => {
  const { create } = event.recipes
  const { ars_nouveau } = event.recipes

  //龙息流体兼容 - create_central_kitchen 2.4.0+ 不再注册 dragon_breath 流体，该流体来自 create_dragons_plus
  //原兼容代码已禁用
  // if (Platform.isLoaded('create_central_kitchen')) {
  //   event.remove({ id: 'create_dragons_plus:emptying/dragon_breath' })
  //   event.remove({ id: 'create_dragons_plus:filling/dragon_breath' })
  //   event.remove({ input: "create_dragons_plus:dragon_breath_bucket", output: "minecraft:bucket" })
  //   event.remove({ id: 'create_connected:filling/fan_ending_catalyst_dragons_breath' })
  //   create.filling('create_connected:fan_ending_catalyst_dragons_breath', [Fluid.of('create_central_kitchen:dragon_breath', 1000), 'minecraft:bucket'])
  //   create.emptying([Fluid.of('create_central_kitchen:dragon_breath', 1000), 'minecraft:bucket'], 'create_dragons_plus:dragon_breath_bucket')
  //   create.filling('create_dragons_plus:dragon_breath_bucket', [Fluid.of('create_central_kitchen:dragon_breath', 1000), 'minecraft:bucket'])
  // }

  //砂纸磨制配方添加为切削   
  create.cutting('northstar:polished_lunar_sapphire', 'northstar:lunar_sapphire_shard')
  create.cutting('rainbowcompound:polished_ender_quartz', 'rainbowcompound:ender_quartz')
  create.cutting('northstar:polished_amethyst', 'minecraft:amethyst_shard')
  create.cutting('create:polished_rose_quartz', 'create:rose_quartz')
  create.cutting('northstar:polished_diamond', 'minecraft:diamond')
  create.cutting('create_compressed:rose_quartz_polished_block', 'create_compressed:rose_quartz_crystal_block')
  //空间收纳器
  create.mechanical_crafting('create_aeronautics_toolgun:portable_structure_container',
    [
      'AABAA',
      ' CCC ',
      'BC CB',
      ' CCC ',
      'AAAAA'
    ],
    {
      A: 'create:industrial_iron_block',
      B: 'ars_nouveau:manipulation_essence',
      C: 'ars_nouveau:air_essence'
    }
  )

  //玫瑰丛剪切
  create.deploying(
    [Item.of('biomesoplenty:rose', 3), CreateItem.of('biomesoplenty:rose', 0.5)],
    ['minecraft:rose_bush', 'minecraft:shears']
  ).keepHeldItem()

  create.compacting('aeronautics:levitite', [Fluid.of('aeronautics:levitite_blend', 1000), 'minecraft:lapis_lazuli']).superheated()
  create.compacting('aeronautics:pearlescent_levitite', [Fluid.of('aeronautics:levitite_blend', 1000), 'ars_nouveau:source_gem']).superheated()

  //创造磁力枪 序列组装配方
  const incomplete_magnetic_gun = 'create_aeronautics_toolgun:magnetic_gun'

  create.sequenced_assembly(
    'create_aeronautics_toolgun:creative_magnetic_gun',
    'create_aeronautics_toolgun:magnetic_gun',
    [
      create.deploying(incomplete_magnetic_gun, [incomplete_magnetic_gun, 'l2complements:explosion_shard']),
      create.deploying(incomplete_magnetic_gun, [incomplete_magnetic_gun, 'ars_nouveau:source_gem_block']),
      create.deploying(incomplete_magnetic_gun, [incomplete_magnetic_gun, 'minecraft:netherite_ingot'])
    ]
  )
    .transitionalItem(incomplete_magnetic_gun)
    .loops(9)

  //人类心脏 附魔装置配方
  ars_nouveau.enchanting_apparatus(
    [
      'ars_nouveau:water_essence',
      'ars_nouveau:water_essence',
      'ars_nouveau:water_essence'
    ],
    'vampirism:weak_human_heart',
    'vampirism:human_heart',
    1000, false
  )
  //创造空灵唱片
  if (Platform.isLoaded('createharmonics')) {
    ars_nouveau.enchanting_apparatus(
      [
        'ars_nouveau:abjuration_essence',
        'ars_nouveau:abjuration_essence',
        'ars_nouveau:abjuration_essence',
        'ars_nouveau:abjuration_essence',
        'ars_nouveau:abjuration_essence',
        'ars_nouveau:abjuration_essence',
        'ars_nouveau:abjuration_essence',
        'ars_nouveau:abjuration_essence'
      ],
      'createharmonics:netherite_ethereal_record',
      'createharmonics:creative_ethereal_record',
      2500
    )
  }
  //紫颂果
  ars_nouveau.enchanting_apparatus(
    [
      'minecraft:dragon_breath'
    ],
    'minecraft:apple',
    'minecraft:chorus_fruit',
    500
  )
  if (Platform.isLoaded('create_dragons_plus')) {
    create.filling('minecraft:chorus_fruit', ['minecraft:apple', Fluid.of('create_dragons_plus:dragon_breath', 250)])
  }
  //幻翼膜
  ars_nouveau.enchanting_apparatus(
    [
      'minecraft:dragon_breath'
    ],
    'minecraft:leather',
    'minecraft:phantom_membrane',
    500
  )

  //动力刷怪笼配方修改
  if (Platform.isLoaded('create_mechanical_spawner')) {
    event.remove({ id: 'create_mechanical_spawner:mechanical_spawner' })
    event.custom({
      "type": "create:mechanical_crafting",
      "acceptMirrored": true,
      "key": {
        "B": {
          "tag": "c:ingots/brass"
        },
        "E": {
          "item": "ars_nouveau:conjuration_essence"
        },
        "H": {
          "item": "create:shaft"
        },
        "I": {
          "item": "minecraft:iron_bars"
        },
        "S": {
          "tag": "c:plates/brass"
        }
      },
      "pattern": [
        "BSSSB",
        "BIIIB",
        "BIEIB",
        "BIIIB",
        "BSHSB"
      ],
      "result": {
        "id": "create_mechanical_spawner:mechanical_spawner"
      }
    })
  }

  //创造吸血鬼的伞 序列组装配方
  const incomplete1 = 'baiyin:incomplete_creative_umbrella'

  create.sequenced_assembly(
    'vampiresneedumbrellas:creative_umbrella',
    'vampiresneedumbrellas:diamond_umbrella_rod',
    [
      create.deploying(incomplete1, [incomplete1, 'minecraft:string']),
      create.deploying(incomplete1, [incomplete1, 'ars_nouveau:abjuration_essence']),
      create.deploying(incomplete1, [incomplete1, 'minecraft:feather']),
      create.filling(incomplete1, [incomplete1, Fluid.of('vampirism:blood', 300)])
    ]
  )
    .transitionalItem(incomplete1)
    .loops(64)

  //紫水晶簇
  const incomplete_amethyst = 'minecraft:amethyst_shard'
  create.sequenced_assembly(
    'minecraft:amethyst_cluster',
    'minecraft:amethyst_shard',
    [
      create.filling(incomplete_amethyst, [incomplete_amethyst, Fluid.of('starbunclemania:source_fluid', 100)]),
      create.filling(incomplete_amethyst, [incomplete_amethyst, Fluid.water(100)])
    ]
  ).transitionalItem(incomplete_amethyst)
    .loops(2)

  //拆解台配方
  event.remove({ id: 'twilightforest:uncrafting_table' })
  event.recipes.ars_nouveau.enchanting_apparatus(
    [
      'twilightforest:snow_queen_trophy',
      'twilightforest:alpha_yeti_trophy',
      'twilightforest:ur_ghast_trophy',
      'twilightforest:hydra_trophy',
      'twilightforest:knight_phantom_trophy',
      'twilightforest:minoshroom_trophy',
      'twilightforest:lich_trophy',
      'twilightforest:naga_trophy',
    ],
    'twilightforest:lamp_of_cinders',
    'twilightforest:uncrafting_table',
    9999
  )

  // 已移除：Valkyrien Skies 不支持 1.21.1（vs_tournament 物品移除 + vs_clockwork 创造重力枪配方）

  //电子管
  create.deploying('create:electron_tube', ['create:iron_sheet', 'create:polished_rose_quartz'])
  //随机生物培养液
  event.remove({ id: "create_mechanical_spawner:mixing/spawn_fluid_random_legacy" })
  create.mixing([Fluid.of('create_mechanical_spawner:spawn_fluid_random', 500)], [Fluid.of('minecraft:milk', 250), Fluid.of('vampirism:blood', 250), '5x minecraft:gold_nugget']).heated()
  create.mixing([Fluid.of('create_mechanical_spawner:spawn_fluid_random', 250)], [Fluid.of('kubejs:pure_blood', 50), Fluid.water(200)]).heated()
  //空魂符 — 祭坛合成：已改用数据包 JSON 注册
})
//纯净血液右键沃土/复生沃土转化为血染沃土
BlockEvents.rightClicked(event => {
  if (event.getHand() !== 'MAIN_HAND') return;
  let block = event.getBlock()
  if (block.hasTag('farmersdelight:mushroom_colony_growable_on')) {
    let playerhanditem = event.getItem()
    if (playerhanditem.hasTag('vampirism:pure_blood')) {
      event.block.set('vampiresdelight:bloody_soil');
      const mainhanditem = event.player.mainHandItem;
      mainhanditem.shrink(1)
      playerhanditem.set(mainhanditem)
    }
  }
})
