ServerEvents.recipes(event => {
    const { ars_nouveau } = event.recipes

    //基础魔源投射枪
    event.remove({ id: "ars_armorer:guns_ars/pistol_source_ejector_ars" })
    event.remove({ id: "ars_armorer:guns/pistol_source_ejector" })
    ars_nouveau.enchanting_apparatus(
        [
            'create:brass_ingot',
            'minecraft:gold_ingot',
            'ars_nouveau:source_gem',
            'ars_nouveau:source_jar',
            'ars_nouveau:air_essence'
        ],
        'ars_nouveau:rotating_spell_turret',
        Item.of('tacz:modern_kinetic_gun[minecraft:custom_data={GunFireMode:"SEMI",GunId:"ars_armorer:pistol_source_ejector"}]'),
        1000
    )
    //遥击魔源射束枪
    event.remove({ id: "ars_armorer:guns_ars/sniper_distance_ejector_ars" })
    event.remove({ id: "ars_armorer:guns/sniper_distance_ejector" })
    ars_nouveau.enchanting_apparatus(
        [
            'create:brass_block',
            'minecraft:gold_ingot',
            'ars_nouveau:source_gem_block',
            'ars_nouveau:purple_archwood_log',
            'ars_nouveau:source_jar',
            'minecraft:magenta_stained_glass',
            'ars_nouveau:air_essence',
            'ars_nouveau:blank_parchment'
        ],
        'ars_nouveau:rotating_spell_turret',
        Item.of('tacz:modern_kinetic_gun[minecraft:custom_data={GunFireMode:"SEMI",GunId:"ars_armorer:sniper_distance_ejector"}]'),
        3000
    )
    //激流魔源射束枪
    event.remove({ id: "ars_armorer:guns_ars/auto_rifle_stream_ejector_ars" })
    event.remove({ id: "ars_armorer:guns/auto_rifle_stream_ejector" })
    ars_nouveau.enchanting_apparatus(
        [
            'ars_nouveau:source_jar',
            'create:brass_block',
            'minecraft:gold_block',
            'ars_nouveau:source_gem_block',
            'ars_nouveau:purple_archwood_log',
            'minecraft:diamond',
            'ars_nouveau:air_essence',
            'ars_nouveau:blank_parchment',
        ],
        'ars_nouveau:rotating_spell_turret',
        Item.of('tacz:modern_kinetic_gun[minecraft:custom_data={GunFireMode:"AUTO",GunId:"ars_armorer:auto_rifle_stream_ejector"}]'),
        3000
    )
    //溅射型魔源投射枪
    event.remove({ id: "ars_armorer:guns_ars/shotgun_splash_ejector_ars" })
    event.remove({ id: "ars_armorer:guns/shotgun_splash_ejector" })
    ars_nouveau.enchanting_apparatus(
        [
            'ars_nouveau:source_jar',
            'create:brass_block',
            'ars_nouveau:source_gem_block',
            'ars_nouveau:blank_parchment',
            'ars_nouveau:air_essence',
            'minecraft:quartz',
            'ars_nouveau:purple_archwood_log',
        ],
        'ars_nouveau:rotating_spell_turret',
        Item.of('tacz:modern_kinetic_gun[minecraft:custom_data={GunFireMode:"SEMI",GunId:"ars_armorer:shotgun_splash_ejector"}]'),
        2000
    )
    //喷射型魔源投射枪
    event.remove({ id: "ars_armorer:guns_ars/shotgun_jet_ejector_ars" })
    event.remove({ id: "ars_armorer:guns/shotgun_jet_ejector" })
    ars_nouveau.enchanting_apparatus(
        [
            'ars_nouveau:source_jar',
            'create:brass_block',
            'ars_nouveau:source_gem_block',
            'ars_nouveau:blank_parchment',
            'ars_nouveau:air_essence',
            'minecraft:quartz',
            'minecraft:quartz',
            'ars_nouveau:purple_archwood_log',
        ],
        'ars_nouveau:rotating_spell_turret',
        Item.of('tacz:modern_kinetic_gun[minecraft:custom_data={GunFireMode:"AUTO",GunId:"ars_armorer:shotgun_jet_ejector"}]'),
        2000
    )
    //魔能采矿钻
    event.remove({ id: "ars_armorer:guns_ars/special_miner_drill_ars" })
    event.remove({ id: "ars_armorer:guns/special_miner_drill" })
    ars_nouveau.enchanting_apparatus(
        [
            'ars_nouveau:source_gem_block',
            'ars_nouveau:source_gem_block',
            'ars_nouveau:source_gem_block',
            'create:brass_block',
            'minecraft:gold_block',
            'minecraft:gold_block',
            'ars_nouveau:source_jar',
            'ars_nouveau:blank_parchment',
        ],
        'ars_nouveau:rotating_spell_turret',
        Item.of('tacz:modern_kinetic_gun[minecraft:custom_data={GunFireMode:"BURST",GunId:"ars_armorer:special_miner_drill"}]'),
        3500
    )
    //轰炸魔源抛射炮
    event.remove({ id: "ars_armorer:guns_ars/mortar_source_thrower_ars" })
    event.remove({ id: "ars_armorer:guns/mortar_source_thrower" })
    ars_nouveau.enchanting_apparatus(
        [
            'ars_nouveau:source_jar',
            'ars_nouveau:blank_parchment',
            'minecraft:diamond_block',
            'create:brass_block',
            'minecraft:netherite_ingot',
            'minecraft:gold_block',
            'ars_elemental:firenando_charm',
            'ars_nouveau:source_gem_block',
        ],
        'ars_elemental:fire_turret',
        Item.of('tacz:modern_kinetic_gun[minecraft:custom_data={GunFireMode:"SEMI",GunId:"ars_armorer:mortar_source_thrower"}]'),
        6666
    )
    //魔源飞刀
    event.remove({ id: "ars_armorer:guns_ars/special_source_flying_blade_ars" })
    event.remove({ id: "ars_armorer:guns/special_source_flying_blade" })
    ars_nouveau.enchanting_apparatus(
        [
            'arsdelight:enchanters_knife',
            'arsdelight:enchanters_knife',
            'arsdelight:enchanters_knife',
            'arsdelight:enchanters_knife',
            'arsdelight:enchanters_knife',
            'arsdelight:enchanters_knife',
        ],
        'ars_nouveau:source_jar',
        Item.of('tacz:modern_kinetic_gun[minecraft:custom_data={GunFireMode:"SEMI",GunId:"ars_armorer:special_source_flying_blade"}]'),
        3000
    )
})
