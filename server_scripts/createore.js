ServerEvents.recipes(event => {

  event.remove({ id: 'createoreexcavation:drilling/coal' })
  event.remove({ id: 'createoreexcavation:drilling/copper' })
  event.remove({ id: 'createoreexcavation:drilling/diamond' })
  event.remove({ id: 'createoreexcavation:drilling/emerald' })
  event.remove({ id: 'createoreexcavation:drilling/glowstone' })
  event.remove({ id: 'createoreexcavation:drilling/gold' })
  event.remove({ id: 'createoreexcavation:drilling/hardened_diamond' })
  event.remove({ id: 'createoreexcavation:drilling/iron' })
  event.remove({ id: 'createoreexcavation:drilling/lapis' })
  event.remove({ id: 'createoreexcavation:drilling/nether_gold' })
  event.remove({ id: 'createoreexcavation:drilling/netherite' })
  event.remove({ id: 'createoreexcavation:drilling/quartz' })
  event.remove({ id: "createoreexcavation:drilling/redstone" })
  event.remove({ id: 'createoreexcavation:drilling/zinc' })

  event.remove({ id: 'createoreexcavation:ore_vein_type/coal' })
  event.remove({ id: 'createoreexcavation:ore_vein_type/copper' })
  event.remove({ id: 'createoreexcavation:ore_vein_type/diamond' })
  event.remove({ id: 'createoreexcavation:ore_vein_type/emerald' })
  event.remove({ id: 'createoreexcavation:ore_vein_type/glowstone' })
  event.remove({ id: 'createoreexcavation:ore_vein_type/gold' })
  event.remove({ id: 'createoreexcavation:ore_vein_type/hardened_diamond' })
  event.remove({ id: 'createoreexcavation:ore_vein_type/iron' })
  event.remove({ id: 'createoreexcavation:ore_vein_type/lapis' })
  event.remove({ id: 'createoreexcavation:ore_vein_type/nether_gold' })
  event.remove({ id: 'createoreexcavation:ore_vein_type/netherite' })
  event.remove({ id: "createoreexcavation:ore_vein_type/quartz" })
  event.remove({ id: 'createoreexcavation:ore_vein_type/redstone' })
  event.remove({ id: 'createoreexcavation:ore_vein_type/water' })
  event.remove({ id: 'createoreexcavation:ore_vein_type/zinc' })

  const { createoreexcavation } = event.recipes

  //天然冷却液
  createoreexcavation.vein('{"text":"天然冷却液"}', 'kubejs:coolant_bucket')
    .placement(5, 3, 123123)
    .id("kubejsore:coolant")
    .biomeWhitelist('minecraft:is_ocean')
  createoreexcavation.extracting('kubejs:coolant 50', 'kubejsore:coolant', 20)
    .id('kubejsore:coolant_bucket1')
    .stress(256)

  //冷却液配方
  event.recipes.create.mixing(Fluid.of('kubejs:super_coolant', 250),
    [Fluid.of("kubejs:coolant", 250), 'minecraft:packed_ice', 'minecraft:lapis_lazuli']
  )


  //煤炭
  createoreexcavation.vein('{"text":"煤炭矿脉"}', 'minecraft:coal')
    .placement(24, 5, 123124)
    .id("kubejsore:coal")
    .biomeWhitelist('minecraft:is_overworld')
  createoreexcavation.drilling('minecraft:coal', 'kubejsore:coal', 40)
    .id('kubejsore:coal1')
    .stress(64)


  //粗铜
  createoreexcavation.vein('{"text":"粗铜矿脉"}', 'minecraft:raw_copper')
    .placement(24, 5, 123125)
    .id("kubejsore:raw_copper")
    .biomeWhitelist('minecraft:is_overworld')
  createoreexcavation.drilling(['minecraft:raw_copper', CreateItem.of('minecraft:raw_copper_block', 0.2)], 'kubejsore:raw_copper', 200)
    .stress(128)
    .id("kubejsore:raw_copper1")


  //钻石原石
  createoreexcavation.vein('{"text":"钻石原石矿脉"}', 'createoreexcavation:raw_diamond')
    .placement(50, 10, 123126)
    .id("kubejsore:raw_diamond")
    .biomeWhitelist('minecraft:is_overworld')
  createoreexcavation.drilling('createoreexcavation:raw_diamond', 'kubejsore:raw_diamond', 1200)
    .fluid('kubejs:coolant 100')
    .drill('createoreexcavation:diamond_drill')
    .stress(512)
    .id("kubejsore:raw_diamond1")


  //绿宝石原石
  createoreexcavation.vein('{"text":"绿宝石原石矿脉"}', 'createoreexcavation:raw_emerald')
    .placement(50, 10, 123127)
    .id("kubejsore:raw_emerald")
    .biomeWhitelist('minecraft:is_overworld')
  createoreexcavation.drilling('createoreexcavation:raw_emerald', 'kubejsore:raw_emerald', 1200)
    .fluid('kubejs:coolant 50')
    .drill('createoreexcavation:diamond_drill')
    .stress(512)
    .id("kubejsore:raw_emerald1")


  //萤石粉
  createoreexcavation.vein('{"text":"荧石粉矿脉"}', 'minecraft:glowstone_dust')
    .placement(24, 5, 123128)
    .id("kubejsore:glowstone_dust")
    .biomeWhitelist('minecraft:is_nether')
  createoreexcavation.drilling('minecraft:glowstone_dust', 'kubejsore:glowstone_dust', 200)
    .stress(128)
    .id("kubejsore:glowstone_dust1")


  //粗金（主世界）
  createoreexcavation.vein('{"text":"粗金矿脉"}', 'minecraft:raw_gold')
    .placement(36, 5, 123129)
    .id("kubejsore:raw_gold")
    .biomeWhitelist('minecraft:is_overworld')
  createoreexcavation.drilling(['minecraft:raw_gold', CreateItem.of('minecraft:raw_gold_block', 0.2)], 'kubejsore:raw_gold', 600)
    .stress(256)
    .fluid('kubejs:coolant 10')
    .drill('createoreexcavation:diamond_drill')
    .id("kubejsore:raw_gold1")


  //粗铁
  createoreexcavation.vein('{"text":"粗铁矿脉"}', 'minecraft:raw_iron')
    .placement(30, 5, 123130)
    .id('kubejsore:raw_iron')
    .biomeWhitelist('minecraft:is_overworld')
  createoreexcavation.drilling(['minecraft:raw_iron', CreateItem.of('minecraft:raw_iron_block', 0.2)], 'kubejsore:raw_iron', 400)
    .stress(192)
    .id('kubejsore:raw_iron1')


  //青金石
  createoreexcavation.vein('{"text":"青金石矿脉"}', 'minecraft:lapis_lazuli')
    .placement(36, 5, 123131)
    .id('kubejsore:lapis_lazuli')
    .biomeWhitelist('minecraft:is_overworld')
  createoreexcavation.drilling('minecraft:lapis_lazuli', 'kubejsore:lapis_lazuli', 400)
    .stress(256)
    .id('kubejsore:lapis_lazuli1')


  //金粒（下界）
  createoreexcavation.vein('{"text":"金粒矿脉"}', 'minecraft:gold_nugget')
    .placement(24, 5, 123132)
    .id('kubejsore:gold_nugget')
    .biomeWhitelist('minecraft:is_nether')
  createoreexcavation.drilling(['6x minecraft:gold_nugget', CreateItem.of('minecraft:gold_nugget', 0.5)], 'kubejsore:gold_nugget', 200)
    .stress(192)
    .id('kubejsore:gold_nugget1')

  //远古残骸
  createoreexcavation.vein('{"text":"远古残骸矿脉"}', 'minecraft:ancient_debris')
    .placement(60, 10, 123133)
    .id('kubejsore:ancient_debris')
    .biomeWhitelist('minecraft:is_nether')
  createoreexcavation.drilling(
    [
      CreateItem.of('minecraft:ancient_debris', 0.2),
      CreateItem.of('minecraft:netherrack', 0.8),
      CreateItem.of('minecraft:gold_nugget', 0.5),
      CreateItem.of('minecraft:magma_block', 0.2)
    ],
    'kubejsore:ancient_debris', 4800)

    .fluid('kubejs:super_coolant 1000')
    .drill('createoreexcavation:netherite_drill')
    .stress(1024)
    .id('kubejsore:ancient_debris1')


  //石英
  createoreexcavation.vein('{"text":"石英矿脉"}', 'minecraft:quartz')
    .placement(24, 5, 123134)
    .id('kubejsore:quartz')
    .biomeWhitelist('minecraft:is_nether')
  createoreexcavation.drilling('5x minecraft:quartz', 'kubejsore:quartz', 400)
    .stress(256)
    .id('kubejsore:quartz1')


  //红石原石
  createoreexcavation.vein('{"text":"红石原石矿脉"}', 'createoreexcavation:raw_redstone')
    .placement(36, 5, 123135)
    .id('kubejsore:raw_redstone')
    .biomeWhitelist('minecraft:is_overworld')
  createoreexcavation.drilling('createoreexcavation:raw_redstone', 'kubejsore:raw_redstone', 400)
    .stress(256)
    .id('kubejsore:raw_redstone1')


  //粗锌
  createoreexcavation.vein('{"text":"粗锌矿脉"}', 'create:raw_zinc')
    .placement(24, 5, 123136)
    .id('kubejsore:raw_zinc')
    .biomeWhitelist('minecraft:is_overworld')
  createoreexcavation.drilling(['create:raw_zinc', CreateItem.of('create:raw_zinc_block', 0.2)], 'kubejsore:raw_zinc', 200)
    .stress(128)
    .id('kubejsore:raw_zinc1')
})