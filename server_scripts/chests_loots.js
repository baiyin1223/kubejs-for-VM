// ==========================================
// LootJS v3 迁移: addLootTableModifier → addTableModifier
// pool.addLoot → pool.addEntry, pool.randomChance → pool.when
// ==========================================

LootJS.modifiers(event => {
    // 删除拆解台战利品
    event.addTableModifier('twilightforest:hill_2')
        .removeLoot('twilightforest:uncrafting_table')

    event.addTableModifier('twilightforest:graveyard')
        .removeLoot('twilightforest:uncrafting_table')

    //添加吸血鬼之书战利品
    event.addTableModifier("twilightforest:chests/darktower_boss")
        .addLoot('vampirism:vampire_book')
    event.addTableModifier("aether:chests/dungeon/silver/silver_dungeon_reward")
        .addLoot('vampirism:vampire_book')
    event.addTableModifier("aether:chests/dungeon/bronze/bronze_dungeon_reward")
        .addLoot('vampirism:vampire_book')
    event.addTableModifier("aether:chests/dungeon/gold/gold_dungeon_reward")
        .addLoot('vampirism:vampire_book')

    //损坏外星钟盘构件
    event.addTableModifier('northstar:chests/martian_base_chest')
        .randomChance(0.3)
        .addLoot('baiyin:damaged_clock_component')
    event.addTableModifier('northstar:chests/martian_base_seed_chest')
        .randomChance(0.3)
        .addLoot('baiyin:damaged_clock_component')

    //蔷薇诗
    event.addTableModifier('baiyin:chests/rose_invitation')
        .pool((pool) => {
            pool.rolls(1);
            pool.addEntry(LootEntry.of('vampirism:human_heart', 5));
        })
        .pool((pool) => {
            pool.rolls(1);
            pool.when(c => { c.randomChance(0.5) });
            pool.addEntry(LootEntry.of('baiyin:raffle_ticket_common'));
        })
        .pool((pool) => {
            pool.rolls(1);
            pool.when(c => { c.randomChance(0.2) });
            pool.addEntry(LootEntry.of('baiyin:raffle_ticket_rare'));
        })
        .pool((pool) => {
            pool.rolls(1);
            pool.when(c => { c.randomChance(0.1) });
            pool.addEntry(LootEntry.of('baiyin:raffle_ticket_epic'));
        })
        .pool((pool) => {
            pool.rolls(1);
            pool.when(c => { c.randomChance(0.01) });
            pool.addEntry(LootEntry.of('baiyin:raffle_ticket_legendary'));
        });
})


