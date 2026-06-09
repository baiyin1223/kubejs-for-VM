// 护甲耐久修改脚本
// 注：属性修改（生命值、护甲值、韧性、攻速、击退抗性）已迁移至 baiyin 模组 Java 代码
// 此脚本仅保留 maxDamage（耐久值）修改

ItemEvents.modification(event => {

    // ==================== Ars Elemental 元素护甲 ====================

    // Ars Elemental火系护甲
    event.modify('ars_elemental:fire_hat', item => { item.maxDamage = 1320; });
    event.modify('ars_elemental:fire_robes', item => { item.maxDamage = 1920; });
    event.modify('ars_elemental:fire_leggings', item => { item.maxDamage = 1800; });
    event.modify('ars_elemental:fire_boots', item => { item.maxDamage = 1560; });

    // Ars Elemental风系护甲
    event.modify('ars_elemental:air_hat', item => { item.maxDamage = 1320; });
    event.modify('ars_elemental:air_robes', item => { item.maxDamage = 1920; });
    event.modify('ars_elemental:air_leggings', item => { item.maxDamage = 1800; });
    event.modify('ars_elemental:air_boots', item => { item.maxDamage = 1560; });

    // Ars Elemental水系护甲
    event.modify('ars_elemental:aqua_hat', item => { item.maxDamage = 1320; });
    event.modify('ars_elemental:aqua_robes', item => { item.maxDamage = 1920; });
    event.modify('ars_elemental:aqua_leggings', item => { item.maxDamage = 1800; });
    event.modify('ars_elemental:aqua_boots', item => { item.maxDamage = 1560; });

    // Ars Elemental土系护甲
    event.modify('ars_elemental:earth_hat', item => { item.maxDamage = 1320; });
    event.modify('ars_elemental:earth_robes', item => { item.maxDamage = 1920; });
    event.modify('ars_elemental:earth_leggings', item => { item.maxDamage = 1800; });
    event.modify('ars_elemental:earth_boots', item => { item.maxDamage = 1560; });

    // ==================== Ars Technica 护甲 ====================

    // Ars Technica 工匠套
    event.modify('ars_technica:artificer_cap', item => { item.maxDamage = 1320; });
    event.modify('ars_technica:artificer_tunic', item => { item.maxDamage = 1920; });
    event.modify('ars_technica:artificer_pants', item => { item.maxDamage = 1800; });
    event.modify('ars_technica:artificer_shoes', item => { item.maxDamage = 1560; });

    // Ars Technica 机械守卫套
    event.modify('ars_technica:machinaguard_helmet', item => { item.maxDamage = 1320; });
    event.modify('ars_technica:machinaguard_chestplate', item => { item.maxDamage = 1920; });
    event.modify('ars_technica:machinaguard_leggings', item => { item.maxDamage = 1800; });
    event.modify('ars_technica:machinaguard_boots', item => { item.maxDamage = 1560; });

    // Ars Technica 技术法师套
    event.modify('ars_technica:technomancer_helmet', item => { item.maxDamage = 1320; });
    event.modify('ars_technica:technomancer_chestplate', item => { item.maxDamage = 1920; });
    event.modify('ars_technica:technomancer_leggings', item => { item.maxDamage = 1800; });
    event.modify('ars_technica:technomancer_boots', item => { item.maxDamage = 1560; });

    // ==================== Ars Elemental 重甲 ====================

    // Ars Elemental水系重甲
    event.modify('ars_elemental:aqua_helmet', item => { item.maxDamage = 1320; });
    event.modify('ars_elemental:aqua_chestplate', item => { item.maxDamage = 1920; });
    event.modify('ars_elemental:aqua_leggings_heavy', item => { item.maxDamage = 1800; });
    event.modify('ars_elemental:aqua_boots_heavy', item => { item.maxDamage = 1560; });

    // Ars Elemental土系重甲
    event.modify('ars_elemental:earth_helmet', item => { item.maxDamage = 1320; });
    event.modify('ars_elemental:earth_chestplate', item => { item.maxDamage = 1920; });
    event.modify('ars_elemental:earth_leggings_heavy', item => { item.maxDamage = 1800; });
    event.modify('ars_elemental:earth_boots_heavy', item => { item.maxDamage = 1560; });

    // Ars Elemental风系重甲
    event.modify('ars_elemental:air_helmet', item => { item.maxDamage = 1320; });
    event.modify('ars_elemental:air_chestplate', item => { item.maxDamage = 1920; });
    event.modify('ars_elemental:air_leggings_heavy', item => { item.maxDamage = 1800; });
    event.modify('ars_elemental:air_boots_heavy', item => { item.maxDamage = 1560; });

    // Ars Elemental火系重甲
    event.modify('ars_elemental:fire_helmet', item => { item.maxDamage = 1320; });
    event.modify('ars_elemental:fire_chestplate', item => { item.maxDamage = 1920; });
    event.modify('ars_elemental:fire_leggings_heavy', item => { item.maxDamage = 1800; });
    event.modify('ars_elemental:fire_boots_heavy', item => { item.maxDamage = 1560; });

    // ==================== Ars Elemental 轻甲 ====================

    // Ars Elemental水系轻甲
    event.modify('ars_elemental:aqua_hood', item => { item.maxDamage = 1320; });
    event.modify('ars_elemental:aqua_tunic', item => { item.maxDamage = 1920; });
    event.modify('ars_elemental:aqua_pants', item => { item.maxDamage = 1800; });
    event.modify('ars_elemental:aqua_shoes', item => { item.maxDamage = 1560; });

    // Ars Elemental土系轻甲
    event.modify('ars_elemental:earth_hood', item => { item.maxDamage = 1320; });
    event.modify('ars_elemental:earth_tunic', item => { item.maxDamage = 1920; });
    event.modify('ars_elemental:earth_pants', item => { item.maxDamage = 1800; });
    event.modify('ars_elemental:earth_shoes', item => { item.maxDamage = 1560; });

    // Ars Elemental风系轻甲
    event.modify('ars_elemental:air_hood', item => { item.maxDamage = 1320; });
    event.modify('ars_elemental:air_tunic', item => { item.maxDamage = 1920; });
    event.modify('ars_elemental:air_pants', item => { item.maxDamage = 1800; });
    event.modify('ars_elemental:air_shoes', item => { item.maxDamage = 1560; });

    // Ars Elemental火系轻甲
    event.modify('ars_elemental:fire_hood', item => { item.maxDamage = 1320; });
    event.modify('ars_elemental:fire_tunic', item => { item.maxDamage = 1920; });
    event.modify('ars_elemental:fire_pants', item => { item.maxDamage = 1800; });
    event.modify('ars_elemental:fire_shoes', item => { item.maxDamage = 1560; });

    // ==================== Rainbow Compound ====================

    // Rainbow Compound 黑曜石套
    event.modify('rainbowcompound:obsidianite_helmet', item => { item.maxDamage = 880; });
    event.modify('rainbowcompound:obsidianite_chestplate', item => { item.maxDamage = 1280; });
    event.modify('rainbowcompound:obsidianite_leggings', item => { item.maxDamage = 1200; });
    event.modify('rainbowcompound:obsidianite_boots', item => { item.maxDamage = 1040; });

    // Rainbow Compound 彩虹套
    event.modify('rainbowcompound:rainbow_helmet', item => { item.maxDamage = 1430; });
    event.modify('rainbowcompound:rainbow_chestplate', item => { item.maxDamage = 2080; });
    event.modify('rainbowcompound:rainbow_leggings', item => { item.maxDamage = 1950; });
    event.modify('rainbowcompound:rainbow_boots', item => { item.maxDamage = 1690; });

    // ==================== L2 Complements ====================

    // L2 Complements 图腾金套
    event.modify('l2complements:totemic_gold_helmet', item => { item.maxDamage = 880; });
    event.modify('l2complements:totemic_gold_chestplate', item => { item.maxDamage = 1280; });
    event.modify('l2complements:totemic_gold_leggings', item => { item.maxDamage = 1200; });
    event.modify('l2complements:totemic_gold_boots', item => { item.maxDamage = 1040; });

    // L2 Complements 海神套
    event.modify('l2complements:poseidite_helmet', item => { item.maxDamage = 1100; });
    event.modify('l2complements:poseidite_chestplate', item => { item.maxDamage = 1600; });
    event.modify('l2complements:poseidite_leggings', item => { item.maxDamage = 1500; });
    event.modify('l2complements:poseidite_boots', item => { item.maxDamage = 1300; });

    // ==================== 暮色森林 ====================

    // 暮色森林 铁木套
    event.modify('twilightforest:ironwood_helmet', item => { item.maxDamage = 880; });
    event.modify('twilightforest:ironwood_chestplate', item => { item.maxDamage = 1280; });
    event.modify('twilightforest:ironwood_leggings', item => { item.maxDamage = 1200; });
    event.modify('twilightforest:ironwood_boots', item => { item.maxDamage = 1040; });

    // 暮色森林 钢叶套
    event.modify('twilightforest:steeleaf_helmet', item => { item.maxDamage = 880; });
    event.modify('twilightforest:steeleaf_chestplate', item => { item.maxDamage = 1280; });
    event.modify('twilightforest:steeleaf_leggings', item => { item.maxDamage = 1200; });
    event.modify('twilightforest:steeleaf_boots', item => { item.maxDamage = 1040; });

    // 暮色森林 骑士金属套
    event.modify('twilightforest:knightmetal_helmet', item => { item.maxDamage = 880; });
    event.modify('twilightforest:knightmetal_chestplate', item => { item.maxDamage = 1280; });
    event.modify('twilightforest:knightmetal_leggings', item => { item.maxDamage = 1200; });
    event.modify('twilightforest:knightmetal_boots', item => { item.maxDamage = 1040; });

    // 暮色森林 北极套
    event.modify('twilightforest:arctic_helmet', item => { item.maxDamage = 880; });
    event.modify('twilightforest:arctic_chestplate', item => { item.maxDamage = 1280; });
    event.modify('twilightforest:arctic_leggings', item => { item.maxDamage = 1200; });
    event.modify('twilightforest:arctic_boots', item => { item.maxDamage = 1040; });

    // 暮色森林 雪人套
    event.modify('twilightforest:yeti_helmet', item => { item.maxDamage = 880; });
    event.modify('twilightforest:yeti_chestplate', item => { item.maxDamage = 1280; });
    event.modify('twilightforest:yeti_leggings', item => { item.maxDamage = 1200; });
    event.modify('twilightforest:yeti_boots', item => { item.maxDamage = 1040; });

    // 暮色森林 火焰套
    event.modify('twilightforest:fiery_helmet', item => { item.maxDamage = 1210; });
    event.modify('twilightforest:fiery_chestplate', item => { item.maxDamage = 1760; });
    event.modify('twilightforest:fiery_leggings', item => { item.maxDamage = 1650; });
    event.modify('twilightforest:fiery_boots', item => { item.maxDamage = 1430; });

    // ==================== Northstar ====================

    // Northstar 火星钢套
    event.modify('northstar:martian_steel_helmet', item => { item.maxDamage = 880; });
    event.modify('northstar:martian_steel_chestplate', item => { item.maxDamage = 1280; });
    event.modify('northstar:martian_steel_leggings', item => { item.maxDamage = 1200; });
    event.modify('northstar:martian_steel_boots', item => { item.maxDamage = 1040; });

    // Northstar 火星钢太空服套
    event.modify('northstar:martian_steel_space_suit_helmet', item => { item.maxDamage = 1210; });
    event.modify('northstar:martian_steel_space_suit_chestpiece', item => { item.maxDamage = 1760; });
    event.modify('northstar:martian_steel_space_suit_leggings', item => { item.maxDamage = 1650; });
    event.modify('northstar:martian_steel_space_suit_boots', item => { item.maxDamage = 1430; });

    // ==================== Aether ====================

    // Aether 海王星套
    event.modify('aether:neptune_helmet', item => { item.maxDamage = 880; });
    event.modify('aether:neptune_chestplate', item => { item.maxDamage = 1280; });
    event.modify('aether:neptune_leggings', item => { item.maxDamage = 1200; });
    event.modify('aether:neptune_boots', item => { item.maxDamage = 1040; });

    // Aether 女武神套
    event.modify('aether:valkyrie_helmet', item => { item.maxDamage = 1100; });
    event.modify('aether:valkyrie_chestplate', item => { item.maxDamage = 1600; });
    event.modify('aether:valkyrie_leggings', item => { item.maxDamage = 1500; });
    event.modify('aether:valkyrie_boots', item => { item.maxDamage = 1300; });

    // Aether 凤凰套
    event.modify('aether:phoenix_helmet', item => { item.maxDamage = 1210; });
    event.modify('aether:phoenix_chestplate', item => { item.maxDamage = 1760; });
    event.modify('aether:phoenix_leggings', item => { item.maxDamage = 1650; });
    event.modify('aether:phoenix_boots', item => { item.maxDamage = 1430; });

    // Aether 黑曜石套
    event.modify('aether:obsidian_helmet', item => { item.maxDamage = 1210; });
    event.modify('aether:obsidian_chestplate', item => { item.maxDamage = 1760; });
    event.modify('aether:obsidian_leggings', item => { item.maxDamage = 1650; });
    event.modify('aether:obsidian_boots', item => { item.maxDamage = 1430; });
});
