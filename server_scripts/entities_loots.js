// ==========================================
// KubeJS 6 的 ServerEvents.entityLootTables 在 KubeJS 7 中已移除
// 使用 LootJS.lootTables 直接修改实体战利品表
// pool.addItem → pool.addEntry, pool.addEmpty → LootEntry.empty()
// ==========================================

LootJS.lootTables(event => {
    //村民掉落脆弱的人类心脏
    event.getLootTable('minecraft:entities/villager').createPool(pool => {
        pool.addEntry(LootEntry.of('vampirism:weak_human_heart').withWeight(3));
        pool.addEntry(LootEntry.empty().withWeight(7));
    })

    //鸡掉落鸡蛋
    event.getLootTable('minecraft:entities/chicken').createPool(pool => {
        pool.addEntry(LootEntry.of('minecraft:egg', [1, 3]));
    })
})
