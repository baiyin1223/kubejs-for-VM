// TODO: 需实测确认 ars_nouveau / ars_elemental / l2hostility 模组在 1.21.1 中的 ID 是否变更
ServerEvents.recipes(event => {
    const { ars_nouveau } = event.recipes
    const { create } = event.recipes

    //守卫者之眼
    ars_nouveau.enchanting_apparatus(
        [
            'ars_nouveau:water_essence',
            'minecraft:prismarine_crystals',
            'ars_nouveau:water_essence',
            'minecraft:prismarine_crystals',
            'ars_nouveau:water_essence',
            'minecraft:prismarine_crystals',
            'ars_nouveau:water_essence',
            'minecraft:prismarine_crystals',
        ],
        'ars_elemental:anima_essence',
        'l2complements:guardian_eye',
        5000
    )
    //共振之羽
    ars_nouveau.enchanting_apparatus(
        [
            'ars_nouveau:abjuration_essence',
            'ars_additions:sonic_boom_protection_charm',
            'ars_nouveau:abjuration_essence',
        ],
        '#c:feathers', // 1.21.1 迁移: #forge: → #c: (NeoForge 统一标签)
        'l2complements:resonant_feather',
        5000
    )
    //黑石核心
    ars_nouveau.enchanting_apparatus(
        [
            'ars_nouveau:manipulation_essence',
            'minecraft:gold_ingot',
            'ars_nouveau:manipulation_essence',
            'minecraft:gold_ingot',
            'ars_nouveau:manipulation_essence',
            'minecraft:gold_ingot',
            'ars_nouveau:manipulation_essence',
            'minecraft:gold_ingot',
        ],
        'minecraft:blackstone',
        'l2complements:blackstone_core',
        5000
    )
    //破灭残片
    ars_nouveau.enchanting_apparatus(
        [
            'minecraft:tnt',
            'ars_nouveau:abjuration_essence',
            'minecraft:tnt',
            'ars_nouveau:abjuration_essence',
            'minecraft:tnt',
            'ars_nouveau:abjuration_essence',
            'minecraft:tnt',
            'ars_nouveau:abjuration_essence',
        ],
        'minecraft:prismarine_shard',
        'l2complements:explosion_shard',
        5000
    )
    //虚空之眼
    ars_nouveau.enchanting_apparatus(
        [
            'ars_additions:void_protection_charm',
            'ars_nouveau:air_essence',
            'ars_nouveau:air_essence'
        ],
        'minecraft:ender_eye',
        'l2complements:void_eye',
        5000
    )
    //裂空结晶
    ars_nouveau.enchanting_apparatus(
        [
            'minecraft:tnt',
            'minecraft:tnt',
            'ars_nouveau:fire_essence',
            'ars_nouveau:fire_essence',
            'ars_nouveau:fire_essence',
            'ars_nouveau:fire_essence',
            'ars_nouveau:fire_essence',
            'ars_nouveau:fire_essence',
        ],
        'minecraft:phantom_membrane',
        'l2complements:storm_core',
        5000
    )
    //灵魂火种
    ars_nouveau.enchanting_apparatus(
        [
            'minecraft:blaze_powder',
            'ars_nouveau:fire_essence',
            'minecraft:soul_sand',
            'ars_nouveau:fire_essence',
            'minecraft:soul_sand',
            'ars_nouveau:fire_essence',
        ],
        'minecraft:ghast_tear',
        'l2complements:soul_flame',
        5000
    )
    //千风精华
    ars_nouveau.enchanting_apparatus(
        [
            'ars_nouveau:air_essence',
            'ars_nouveau:air_essence',
            'ars_nouveau:air_essence',
            'ars_nouveau:air_essence',
            'ars_nouveau:air_essence',
            'ars_nouveau:air_essence',
            'ars_nouveau:air_essence',
            'ars_nouveau:air_essence',
        ],
        'l2complements:wind_capture_bottle',
        'l2complements:captured_wind',
        5000
    )
    //告死寒霜
    ars_nouveau.enchanting_apparatus(
        [
            'ars_nouveau:conjuration_essence',
            'minecraft:rotten_flesh',
            'ars_nouveau:conjuration_essence',
            'minecraft:rotten_flesh',
            'ars_nouveau:conjuration_essence',
            'ars_nouveau:water_essence',
            'ars_nouveau:water_essence',
            'ars_nouveau:water_essence',
        ],
        'minecraft:powder_snow_bucket',
        'l2complements:hard_ice',
        5000
    )
    //守护立场
    ars_nouveau.enchanting_apparatus(
        [
            'ars_elemental:anima_essence',
            'ars_nouveau:abjuration_essence',
            'ars_nouveau:abjuration_essence',
            'ars_nouveau:abjuration_essence',
            'ars_nouveau:glyph_projectile',
            'ars_nouveau:abjuration_essence',
            'ars_nouveau:abjuration_essence',
            'ars_nouveau:abjuration_essence',
        ],
        'minecraft:wither_skeleton_skull',
        'l2complements:force_field',
        8000
    )
    //逐日之翼
    ars_nouveau.enchanting_apparatus(
        [
            'minecraft:blaze_powder',
            'minecraft:blaze_powder',
            'minecraft:blaze_powder',
            'ars_nouveau:air_essence',
            'ars_nouveau:air_essence',
            'ars_nouveau:fire_essence',
            'ars_nouveau:air_essence',
            'ars_nouveau:air_essence',
        ],
        'minecraft:phantom_membrane',
        'l2complements:sun_membrane',
        5000
    )
    //生命精华
    create.mechanical_crafting('l2complements:life_essence',
        [
            "  A  ",
            " ABA ",
            "ABBBA",
            "ACBCA",
            "ACBCA",
            " AAA "
        ],
        {
            A: 'ars_nouveau:water_essence',
            B: 'minecraft:totem_of_undying',
            C: '#farmersdelight:cabbage_roll_ingredients'
        }
    )
    //亡魂之泪
    create.mechanical_crafting('l2complements:cursed_droplet',
        [
            "  A  ",
            " ABA ",
            "ABCBA",
            "ACCCA",
            "ACBCA",
            " AAA "
        ],
        {
            A: 'minecraft:ghast_tear',
            B: 'minecraft:nether_star',
            C: 'l2complements:soul_flame'
        }
    )
    //恶意精华
    create.mechanical_crafting('l2hostility:hostility_essence',
        [
            "   A   ",
            "  AAA  ",
            " AAAAA ",
            "AABCBAA",
            "AAACAAA",
            " AAAAA "
        ],
        {
            A: 'l2hostility:bottle_of_curse',
            B: 'minecraft:nether_star',
            C: 'minecraft:netherite_ingot'
        }
    )
    //event.replaceInput({input:'l2hostility:dementor'},'l2hostility:dementor','minecraft:nether_star')
    event.replaceInput([{ id: "l2hostility:ring_of_life" }], 'l2hostility:undying', 'minecraft:totem_of_undying')
})
ItemEvents.entityInteracted("l2hostility:bottle_of_sanity", event => {
    let _target = event.target
    if (_target && _target.type != "minecraft:player") {
        event.server.runCommandSilent(`hostility mobs ${_target.getUuid()} level setAndRerollTrait 0`)
        if (!event.player.isCreative()) {
            event.item.count--
        }
        event.cancel()
    }
})
ItemEvents.entityInteracted("l2hostility:hostility_essence", event => {
    let _target = event.target
    if (_target && _target.type != "minecraft:player") {
        event.server.runCommandSilent(`hostility mobs ${_target.getUuid()} level add 100`)
        if (!event.player.isCreative()) {
            event.item.count--
        }
        event.cancel()
    }
})