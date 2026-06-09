ServerEvents.recipes(event => {
  const gunIds = [];
  event.forEachRecipe({}, r => {
    const id = String(r.getId());
    if (id.startsWith('tacz:gun/')) {
      gunIds.push(id);
    }
  });

  gunIds.forEach(id => {
    event.remove({ id: id });
    console.info(`Removed gun recipe: ${id}`);
  });
});
ServerEvents.recipes((event) => {
  //m700
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 10 },
      { item: { item: "create:brass_ingot" }, count: 15 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "rainbowcompound:blazeite_ingot" }, count: 4 },
      { item: { item: "alloyed:steel_ingot" }, count: 45 },
      { item: { item: "minecraft:iron_ingot" }, count: 16 },
    ],
    result: {
      type: "gun",
      id: "tacz:m700",
      count: 1,
    },
  });
  //m107
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 20 },
      { item: { item: "create:brass_ingot" }, count: 15 },
      { item: { item: "minecraft:netherite_ingot" }, count: 6 },
      { item: { item: "create:precision_mechanism" }, count: 4 },
      { item: { item: "alloyed:steel_ingot" }, count: 360 },
      { item: { item: "minecraft:blaze_rod" }, count: 12 },
      { item: { item: "rainbowcompound:glowstoneite_ingot" }, count: 6 },
      { item: { item: "minecraft:redstone" }, count: 15 },
      { item: { item: "minecraft:iron_ingot" }, count: 21 },
    ],
    result: {
      type: "gun",
      id: "tacz:m107",
      count: 1,
    },
  });
  //1873
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { tag: "minecraft:logs" }, count: 20 },
      { item: { item: "create:brass_ingot" }, count: 20 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:gold_ingot" }, count: 13 },
      { item: { item: "alloyed:steel_ingot" }, count: 36 },
    ],
    result: {
      type: "gun",
      id: "tacz:springfield1873",
      count: 1,
    },
  });
  //m95
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 20 },
      { item: { item: "create:brass_ingot" }, count: 15 },
      { item: { item: "minecraft:netherite_ingot" }, count: 8 },
      { item: { item: "create:precision_mechanism" }, count: 4 },
      { item: { item: "minecraft:gold_ingot" }, count: 64 },
      { item: { item: "alloyed:steel_ingot" }, count: 320 },
      { item: { item: "rainbowcompound:glowstoneite_ingot" }, count: 4 },
      { item: { item: "minecraft:redstone" }, count: 23 },
      { item: { item: "minecraft:iron_ingot" }, count: 15 },
    ],
    result: {
      type: "gun",
      id: "tacz:m95",
      count: 1,
    },
  });

  //ai-awp
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 15 },
      { item: { item: "create:brass_ingot" }, count: 24 },
      { item: { item: "minecraft:netherite_ingot" }, count: 4 },
      { item: { item: "create:precision_mechanism" }, count: 4 },
      { item: { item: "minecraft:gold_ingot" }, count: 60 },
      { item: { item: "alloyed:steel_ingot" }, count: 360 },
      { item: { item: "rainbowcompound:blazeite_ingot" }, count: 3 },
      { item: { item: "minecraft:redstone" }, count: 17 },
      { item: { item: "minecraft:iron_ingot" }, count: 14 },
    ],
    result: {
      type: "gun",
      id: "tacz:ai_awp",
      count: 1,
    },
  });

  // 

  //sks
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 8 },
      { item: { item: "create:brass_ingot" }, count: 14 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:gold_ingot" }, count: 10 },
      { item: { item: "alloyed:steel_ingot" }, count: 60 },
      { item: { item: "minecraft:iron_ingot" }, count: 7 },
    ],
    result: {
      type: "gun",
      id: "tacz:sks_tactical",
      count: 1,
    },
  });
  //ak47
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "create:brass_ingot" }, count: 16 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:gold_ingot" }, count: 12 },
      { item: { item: "alloyed:steel_ingot" }, count: 48 },
    ],
    result: {
      type: "gun",
      id: "tacz:ak47",
      count: 1,
    },
  });
  //81?
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { tag: "minecraft:logs" }, count: 5 },
      { item: { item: "minecraft:diamond" }, count: 4 },
      { item: { item: "create:brass_ingot" }, count: 18 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "alloyed:steel_ingot" }, count: 52 },
      { item: { item: "minecraft:redstone" }, count: 11 },
      { item: { item: "minecraft:iron_ingot" }, count: 8 },
    ],
    result: {
      type: "gun",
      id: "tacz:type_81",
      count: 1,
    },
  });

  //95?
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { tag: "minecraft:logs" }, count: 5 },
      { item: { item: "minecraft:diamond" }, count: 4 },
      { item: { item: "create:brass_ingot" }, count: 20 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "alloyed:steel_ingot" }, count: 36 },
      { item: { item: "minecraft:redstone" }, count: 5 },
      { item: { item: "minecraft:iron_ingot" }, count: 2 },
    ],
    result: {
      type: "gun",
      id: "tacz:qbz_95",
      count: 1,
    },
  });

  //hk416
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:quartz" }, count: 16 },
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "create:brass_ingot" }, count: 16 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "alloyed:steel_ingot" }, count: 20 },
      { item: { item: "minecraft:redstone" }, count: 4 },
      { item: { item: "minecraft:iron_ingot" }, count: 3 },
    ],
    result: {
      type: "gun",
      id: "tacz:hk416d",
      count: 1,
    },
  });
  //m4a1
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { tag: "minecraft:logs" }, count: 8 },
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "create:brass_ingot" }, count: 24 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "alloyed:steel_ingot" }, count: 32 },
      { item: { item: "minecraft:redstone" }, count: 8 },
    ],
    result: {
      type: "gun",
      id: "tacz:m4a1",
      count: 1,
    },
  });

  //m16a1
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { tag: "minecraft:logs" }, count: 8 },
      { item: { item: "minecraft:diamond" }, count: 8 },
      { item: { item: "create:brass_ingot" }, count: 32 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "alloyed:steel_ingot" }, count: 40 },
      { item: { item: "minecraft:redstone" }, count: 4 },
      { item: { item: "minecraft:iron_ingot" }, count: 7 },
    ],
    result: {
      type: "gun",
      id: "tacz:m16a1",
      count: 1,
    },
  });

  //G3
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:quartz" }, count: 12 },
      { item: { item: "minecraft:diamond" }, count: 7 },
      { item: { item: "create:brass_ingot" }, count: 24 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "alloyed:steel_ingot" }, count: 28 },
      { item: { item: "minecraft:iron_ingot" }, count: 14 },
    ],
    result: {
      type: "gun",
      id: "tacz:hk_g3",
      count: 1,
    },
  });

  //m16a4
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { tag: "minecraft:logs" }, count: 8 },
      { item: { item: "minecraft:diamond" }, count: 8 },
      { item: { item: "create:brass_ingot" }, count: 40 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "alloyed:steel_ingot" }, count: 32 },
      { item: { item: "minecraft:iron_ingot" }, count: 6 },
    ],
    result: {
      type: "gun",
      id: "tacz:m16a4",
      count: 1,
    },
  });

  //spr15hb
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 8 },
      { item: { item: "create:brass_ingot" }, count: 15 },
      { item: { item: "minecraft:netherite_ingot" }, count: 1 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "alloyed:steel_ingot" }, count: 18 },
      { item: { item: "minecraft:blaze_rod" }, count: 12 },
      { item: { item: "minecraft:iron_ingot" }, count: 8 },
    ],
    result: {
      type: "gun",
      id: "tacz:spr15hb",
      count: 1,
    },
  });

  //mk14
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "create:brass_ingot" }, count: 26 },
      { item: { item: "minecraft:netherite_ingot" }, count: 1 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "alloyed:steel_ingot" }, count: 36 },
      { item: { item: "minecraft:blaze_rod" }, count: 7 },
      { item: { item: "minecraft:redstone" }, count: 16 },
    ],
    result: {
      type: "gun",
      id: "tacz:mk14",
      count: 1,
    },
  });

  //scar_l
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 3 },
      { item: { item: "create:brass_ingot" }, count: 26 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "alloyed:steel_ingot" }, count: 32 },
      { item: { item: "minecraft:redstone" }, count: 13 },
    ],
    result: {
      type: "gun",
      id: "tacz:scar_l",
      count: 1,
    },
  });

  //scar_h
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "create:brass_ingot" }, count: 14 },
      { item: { item: "minecraft:netherite_ingot" }, count: 1 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "alloyed:steel_ingot" }, count: 27 },
      { item: { item: "minecraft:iron_ingot" }, count: 12 },
    ],
    result: {
      type: "gun",
      id: "tacz:scar_h",
      count: 1,
    },
  });

  //aug
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { tag: "minecraft:logs" }, count: 6 },
      { item: { item: "minecraft:amethyst_shard" }, count: 1 },
      { item: { item: "minecraft:diamond" }, count: 4 },
      { item: { item: "create:brass_ingot" }, count: 32 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "alloyed:steel_ingot" }, count: 40 },
      { item: { item: "minecraft:iron_ingot" }, count: 6 },
    ],
    result: {
      type: "gun",
      id: "tacz:aug",
      count: 1,
    },
  });

  //g36k
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:redstone" }, count: 14 },
      { item: { item: "minecraft:diamond" }, count: 4 },
      { item: { item: "create:brass_ingot" }, count: 32 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "alloyed:steel_ingot" }, count: 20 },
      { item: { item: "minecraft:iron_ingot" }, count: 8 },
    ],
    result: {
      type: "gun",
      id: "tacz:g36k",
      count: 1,
    },
  });

  //fn_fal
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:quartz" }, count: 16 },
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "create:brass_ingot" }, count: 34 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "alloyed:steel_ingot" }, count: 25 },
      { item: { item: "minecraft:redstone" }, count: 8 },
    ],
    result: {
      type: "gun",
      id: "tacz:fn_fal",
      count: 1,
    },
  });

  //191
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:iron_ingot" }, count: 8 },
      { item: { item: "minecraft:redstone" }, count: 8 },
      { item: { item: "minecraft:diamond" }, count: 8 },
      { item: { item: "create:brass_ingot" }, count: 24 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "alloyed:steel_ingot" }, count: 19 },
    ],
    result: {
      type: "gun",
      id: "tacz:qbz_191",
      count: 1,
    },
  });

  //
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { tag: "minecraft:logs" }, count: 6 },
      { item: { item: "create:brass_ingot" }, count: 24 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "alloyed:steel_ingot" }, count: 24 },
    ],
    result: {
      type: "gun",
      id: "tacz:db_short",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { tag: "minecraft:logs" }, count: 14 },
      { item: { item: "create:brass_ingot" }, count: 20 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "alloyed:steel_ingot" }, count: 18 },
    ],
    result: {
      type: "gun",
      id: "tacz:db_long",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { tag: "minecraft:logs" }, count: 12 },
      { item: { item: "create:brass_ingot" }, count: 24 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "alloyed:steel_ingot" }, count: 15 },
    ],
    result: {
      type: "gun",
      id: "tacz:m870",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 4 },
      { item: { item: "create:brass_ingot" }, count: 16 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "alloyed:steel_ingot" }, count: 22 },
      { item: { item: "minecraft:redstone" }, count: 7 },
      { item: { item: "minecraft:iron_ingot" }, count: 13 },
    ],
    result: {
      type: "gun",
      id: "tacz:aa12",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "create:brass_ingot" }, count: 12 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "alloyed:steel_ingot" }, count: 24 },
      { item: { item: "minecraft:lapis_lazuli" }, count: 6 },
      { item: { item: "minecraft:redstone" }, count: 5 },
    ],
    result: {
      type: "gun",
      id: "tacz:spas_12",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "create:brass_ingot" }, count: 24 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "alloyed:steel_ingot" }, count: 24 },
      { item: { item: "minecraft:lapis_lazuli" }, count: 8 },
      { item: { item: "minecraft:redstone" }, count: 7 },
    ],
    result: {
      type: "gun",
      id: "tacz:m1014",
      count: 1,
    },
  });


  //
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "create:brass_ingot" }, count: 12 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "alloyed:steel_ingot" }, count: 14 },
    ],
    result: {
      type: "gun",
      id: "tacz:deagle",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 1 },
      { item: { item: "create:brass_ingot" }, count: 10 },
      { item: { item: "alloyed:steel_ingot" }, count: 10 },
    ],
    result: {
      type: "gun",
      id: "tacz:glock_17",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "create:brass_ingot" }, count: 12 },
      { item: { item: "minecraft:gold_ingot" }, count: 6 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "alloyed:steel_ingot" }, count: 14 },
    ],
    result: {
      type: "gun",
      id: "tacz:deagle_golden",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "create:brass_ingot" }, count: 8 },
      { item: { item: "alloyed:steel_ingot" }, count: 8 },
      { item: { tag: "minecraft:logs" }, count: 4 },
    ],
    result: {
      type: "gun",
      id: "tacz:m1911",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "create:brass_ingot" }, count: 12 },
      { item: { item: "alloyed:steel_ingot" }, count: 8 },
    ],
    result: {
      type: "gun",
      id: "tacz:cz75",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 1 },
      { item: { item: "create:brass_ingot" }, count: 8 },
      { item: { item: "alloyed:steel_ingot" }, count: 13 },
      { item: { item: "minecraft:lapis_lazuli" }, count: 6 },
    ],
    result: {
      type: "gun",
      id: "tacz:p320",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 1 },
      { item: { item: "create:brass_ingot" }, count: 11 },
      { item: { item: "alloyed:steel_ingot" }, count: 8 },
      { item: { item: "minecraft:lapis_lazuli" }, count: 4 },
      { item: { tag: "minecraft:logs" }, count: 4 },
    ],
    result: {
      type: "gun",
      id: "tacz:b93r",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "minecraft:gold_ingot" }, count: 4 },
      { item: { item: "create:brass_ingot" }, count: 16 },
      { item: { item: "alloyed:steel_ingot" }, count: 9 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "tacz:timeless50",
      count: 1,
    },
  });

  //?
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "create:brass_ingot" }, count: 16 },
      { item: { item: "alloyed:steel_ingot" }, count: 9 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:redstone" }, count: 4 },
    ],
    result: {
      type: "gun",
      id: "tacz:ump45",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 1 },
      { item: { item: "create:brass_ingot" }, count: 16 },
      { item: { item: "alloyed:steel_ingot" }, count: 9 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:redstone" }, count: 11 },
    ],
    result: {
      type: "gun",
      id: "tacz:hk_mp5a5",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 1 },
      { item: { item: "create:brass_ingot" }, count: 11 },
      { item: { item: "alloyed:steel_ingot" }, count: 16 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "tacz:uzi",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 10 },
      { item: { item: "create:brass_ingot" }, count: 22 },
      { item: { item: "alloyed:steel_ingot" }, count: 42 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:iron_ingot" }, count: 4 },
    ],
    result: {
      type: "gun",
      id: "tacz:vector45",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "minecraft:redstone" }, count: 6 },
      { item: { item: "create:brass_ingot" }, count: 16 },
      { item: { item: "alloyed:steel_ingot" }, count: 21 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:iron_ingot" }, count: 8 },
      { item: { item: "minecraft:redstone" }, count: 8 },
    ],
    result: {
      type: "gun",
      id: "tacz:p90",
      count: 1,
    },
  });

  //

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 8 },
      { item: { item: "minecraft:netherite_ingot" }, count: 6 },
      { item: { item: "create:brass_ingot" }, count: 16 },
      { item: { item: "alloyed:steel_ingot" }, count: 20 },
      { item: { item: "create:precision_mechanism" }, count: 4 },
      { item: { item: "rainbowcompound:glowstoneite_ingot" }, count: 2 },
    ],
    result: {
      type: "gun",
      id: "tacz:rpg7",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "minecraft:netherite_ingot" }, count: 4 },
      { item: { item: "create:brass_ingot" }, count: 34 },
      { item: { item: "alloyed:steel_ingot" }, count: 17 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "rainbowcompound:blazeite_ingot" }, count: 6 },
    ],
    result: {
      type: "gun",
      id: "tacz:m320",
      count: 1,
    },
  });

  //

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 12 },
      { item: { item: "minecraft:netherite_ingot" }, count: 8 },
      { item: { item: "create:brass_ingot" }, count: 34 },
      { item: { item: "alloyed:steel_ingot" }, count: 48 },
      { item: { item: "create:precision_mechanism" }, count: 4 },
      { item: { item: "rainbowcompound:blazeite_ingot" }, count: 8 },
      { item: { item: "minecraft:iron_ingot" }, count: 28 },
      { item: { item: "minecraft:redstone" }, count: 7 },
    ],
    result: {
      type: "gun",
      id: "tacz:m249",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 64 },
      { item: { item: "minecraft:netherite_ingot" }, count: 16 },
      { item: { item: "create:brass_ingot" }, count: 120 },
      { item: { item: "alloyed:steel_ingot" }, count: 60 },
      { item: { item: "create:precision_mechanism" }, count: 12 },
      { item: { item: "rainbowcompound:glowstoneite_ingot" }, count: 8 },
      { item: { item: "rainbowcompound:obsidianite_ingot" }, count: 4 },
      { item: { item: "minecraft:iron_ingot" }, count: 28 },
      { item: { item: "minecraft:redstone" }, count: 18 },
    ],
    result: {
      type: "gun",
      id: "tacz:minigun",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 4 },
      { item: { item: "minecraft:netherite_ingot" }, count: 2 },
      { item: { item: "create:brass_ingot" }, count: 24 },
      { item: { item: "alloyed:steel_ingot" }, count: 31 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
    ],
    result: {
      type: "gun",
      id: "tacz:rpk",
      count: 1,
    },
  });

  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "minecraft:netherite_ingot" }, count: 2 },
      { item: { item: "create:brass_ingot" }, count: 17 },
      { item: { item: "alloyed:steel_ingot" }, count: 21 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "rainbowcompound:blazeite_ingot" }, count: 4 },
      { item: { item: "minecraft:iron_ingot" }, count: 2 },
      { item: { item: "minecraft:redstone" }, count: 8 },
    ],
    result: {
      type: "gun",
      id: "tacz:fn_evolys",
      count: 1,
    },
  });















  // 鏂板鎵嬫灙閰嶆柟
  // USP
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 8 },
      { item: { item: "create:brass_ingot" }, count: 9 },
      { item: { item: "minecraft:diamond" }, count: 1 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:gold_ingot" }, count: 1 },
      { item: { item: "minecraft:lapis_lazuli" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "cib:usp",
      count: 1,
    },
  });

  // R8
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 12 },
      { item: { item: "create:brass_ingot" }, count: 13 },
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:gold_ingot" }, count: 1 },
      { item: { item: "minecraft:lapis_lazuli" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "cib:r8",
      count: 1,
    },
  });

  // QSZ92
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 11 },
      { item: { item: "create:brass_ingot" }, count: 12 },
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:gold_ingot" }, count: 1 },
      { item: { item: "minecraft:lapis_lazuli" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "cib:qsz92",
      count: 1,
    },
  });

  // Type14
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 9 },
      { item: { item: "create:brass_ingot" }, count: 10 },
      { item: { item: "minecraft:diamond" }, count: 1 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:gold_ingot" }, count: 1 },
      { item: { item: "minecraft:lapis_lazuli" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "cib:type14",
      count: 1,
    },
  });

  // PPK
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 7 },
      { item: { item: "create:brass_ingot" }, count: 8 },
      { item: { item: "minecraft:diamond" }, count: 1 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:gold_ingot" }, count: 1 },
      { item: { item: "minecraft:lapis_lazuli" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "cib:ppk",
      count: 1,
    },
  });

  // P250
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 10 },
      { item: { item: "create:brass_ingot" }, count: 11 },
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:gold_ingot" }, count: 1 },
      { item: { item: "minecraft:lapis_lazuli" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "cib:p250",
      count: 1,
    },
  });

  // G18C
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 13 },
      { item: { item: "create:brass_ingot" }, count: 14 },
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:gold_ingot" }, count: 1 },
      { item: { item: "minecraft:lapis_lazuli" }, count: 2 },
    ],
    result: {
      type: "gun",
      id: "cib:g18c",
      count: 1,
    },
  });

  // G19
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 11 },
      { item: { item: "create:brass_ingot" }, count: 12 },
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:gold_ingot" }, count: 1 },
      { item: { item: "minecraft:lapis_lazuli" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "cib:g19",
      count: 1,
    },
  });

  // 鏂板鐙欏嚮鏋厤鏂?  // SVD
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 200 },
      { item: { item: "create:brass_ingot" }, count: 18 },
      { item: { item: "minecraft:diamond" }, count: 12 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 8 },
      { item: { item: "minecraft:redstone" }, count: 6 },
    ],
    result: {
      type: "gun",
      id: "cib:svd",
      count: 1,
    },
  });

  // Type38
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 220 },
      { item: { item: "create:brass_ingot" }, count: 19 },
      { item: { item: "minecraft:diamond" }, count: 13 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 9 },
      { item: { item: "minecraft:redstone" }, count: 7 },
      { item: { item: "minecraft:gold_ingot" }, count: 20 },
    ],
    result: {
      type: "gun",
      id: "cib:type38",
      count: 1,
    },
  });

  // QBU88
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 240 },
      { item: { item: "create:brass_ingot" }, count: 20 },
      { item: { item: "minecraft:diamond" }, count: 14 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 10 },
      { item: { item: "minecraft:redstone" }, count: 8 },
      { item: { item: "minecraft:gold_ingot" }, count: 25 },
      { item: { item: "minecraft:netherite_ingot" }, count: 2 },
    ],
    result: {
      type: "gun",
      id: "cib:qbu88",
      count: 1,
    },
  });

  // SSG08
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 260 },
      { item: { item: "create:brass_ingot" }, count: 21 },
      { item: { item: "minecraft:diamond" }, count: 15 },
      { item: { item: "create:precision_mechanism" }, count: 3 },
      { item: { item: "minecraft:iron_ingot" }, count: 11 },
      { item: { item: "minecraft:redstone" }, count: 9 },
      { item: { item: "minecraft:gold_ingot" }, count: 30 },
      { item: { item: "minecraft:netherite_ingot" }, count: 3 },
      { item: { tag: "minecraft:logs" }, count: 5 },
    ],
    result: {
      type: "gun",
      id: "cib:ssg08",
      count: 1,
    },
  });

  // SV98
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 280 },
      { item: { item: "create:brass_ingot" }, count: 22 },
      { item: { item: "minecraft:diamond" }, count: 16 },
      { item: { item: "create:precision_mechanism" }, count: 3 },
      { item: { item: "minecraft:iron_ingot" }, count: 12 },
      { item: { item: "minecraft:redstone" }, count: 10 },
      { item: { item: "minecraft:gold_ingot" }, count: 35 },
      { item: { item: "minecraft:netherite_ingot" }, count: 4 },
      { item: { tag: "minecraft:logs" }, count: 6 },
    ],
    result: {
      type: "gun",
      id: "cib:sv98",
      count: 1,
    },
  });

  // CS AWP
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 300 },
      { item: { item: "create:brass_ingot" }, count: 23 },
      { item: { item: "minecraft:diamond" }, count: 17 },
      { item: { item: "create:precision_mechanism" }, count: 3 },
      { item: { item: "minecraft:iron_ingot" }, count: 13 },
      { item: { item: "minecraft:redstone" }, count: 11 },
      { item: { item: "minecraft:gold_ingot" }, count: 40 },
      { item: { item: "minecraft:netherite_ingot" }, count: 5 },
      { item: { tag: "minecraft:logs" }, count: 7 },
      { item: { item: "rainbowcompound:blazeite_ingot" }, count: 2 },
    ],
    result: {
      type: "gun",
      id: "cib:cs_awp",
      count: 1,
    },
  });

  // M99
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 320 },
      { item: { item: "create:brass_ingot" }, count: 24 },
      { item: { item: "minecraft:diamond" }, count: 18 },
      { item: { item: "create:precision_mechanism" }, count: 4 },
      { item: { item: "minecraft:iron_ingot" }, count: 14 },
      { item: { item: "minecraft:redstone" }, count: 12 },
      { item: { item: "minecraft:gold_ingot" }, count: 45 },
      { item: { item: "minecraft:netherite_ingot" }, count: 6 },
      { item: { tag: "minecraft:logs" }, count: 8 },
      { item: { item: "rainbowcompound:blazeite_ingot" }, count: 3 },
      { item: { item: "rainbowcompound:glowstoneite_ingot" }, count: 2 },
    ],
    result: {
      type: "gun",
      id: "cib:m99",
      count: 1,
    },
  });

  // 鏂板姝ユ灙閰嶆柟
  // Type73
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 28 },
      { item: { item: "create:brass_ingot" }, count: 19 },
      { item: { item: "minecraft:diamond" }, count: 4 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:iron_ingot" }, count: 7 },
      { item: { item: "minecraft:redstone" }, count: 4 },
      { item: { item: "minecraft:gold_ingot" }, count: 3 },
      { item: { tag: "minecraft:logs" }, count: 3 },
    ],
    result: {
      type: "gun",
      id: "cib:type73",
      count: 1,
    },
  });

  // Negev
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 35 },
      { item: { item: "create:brass_ingot" }, count: 24 },
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 9 },
      { item: { item: "minecraft:redstone" }, count: 6 },
      { item: { item: "minecraft:gold_ingot" }, count: 4 },
      { item: { tag: "minecraft:logs" }, count: 4 },
      { item: { item: "minecraft:quartz" }, count: 2 },
    ],
    result: {
      type: "gun",
      id: "cib:negev",
      count: 1,
    },
  });

  // Type11
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 32 },
      { item: { item: "create:brass_ingot" }, count: 22 },
      { item: { item: "minecraft:diamond" }, count: 5 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 8 },
      { item: { item: "minecraft:redstone" }, count: 5 },
      { item: { item: "minecraft:gold_ingot" }, count: 4 },
      { item: { tag: "minecraft:logs" }, count: 3 },
    ],
    result: {
      type: "gun",
      id: "cib:type11",
      count: 1,
    },
  });

  // OTS14
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 30 },
      { item: { item: "create:brass_ingot" }, count: 20 },
      { item: { item: "minecraft:diamond" }, count: 5 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:iron_ingot" }, count: 8 },
      { item: { item: "minecraft:redstone" }, count: 5 },
      { item: { item: "minecraft:gold_ingot" }, count: 3 },
      { item: { tag: "minecraft:logs" }, count: 3 },
      { item: { item: "minecraft:netherite_ingot" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "cib:ots14",
      count: 1,
    },
  });

  // LA89
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 33 },
      { item: { item: "create:brass_ingot" }, count: 23 },
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 9 },
      { item: { item: "minecraft:redstone" }, count: 6 },
      { item: { item: "minecraft:gold_ingot" }, count: 4 },
      { item: { tag: "minecraft:logs" }, count: 4 },
      { item: { item: "minecraft:quartz" }, count: 2 },
    ],
    result: {
      type: "gun",
      id: "cib:la89",
      count: 1,
    },
  });

  // FAL
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 36 },
      { item: { item: "create:brass_ingot" }, count: 25 },
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 10 },
      { item: { item: "minecraft:redstone" }, count: 6 },
      { item: { item: "minecraft:gold_ingot" }, count: 5 },
      { item: { tag: "minecraft:logs" }, count: 4 },
      { item: { item: "minecraft:quartz" }, count: 2 },
    ],
    result: {
      type: "gun",
      id: "cib:fal",
      count: 1,
    },
  });

  // QBZ192
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 31 },
      { item: { item: "create:brass_ingot" }, count: 21 },
      { item: { item: "minecraft:diamond" }, count: 5 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 8 },
      { item: { item: "minecraft:redstone" }, count: 5 },
      { item: { item: "minecraft:gold_ingot" }, count: 4 },
      { item: { tag: "minecraft:logs" }, count: 3 },
    ],
    result: {
      type: "gun",
      id: "cib:qbz192",
      count: 1,
    },
  });

  // Galil
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 34 },
      { item: { item: "create:brass_ingot" }, count: 24 },
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 9 },
      { item: { item: "minecraft:redstone" }, count: 6 },
      { item: { item: "minecraft:gold_ingot" }, count: 4 },
      { item: { tag: "minecraft:logs" }, count: 4 },
      { item: { item: "minecraft:quartz" }, count: 2 },
    ],
    result: {
      type: "gun",
      id: "cib:galil",
      count: 1,
    },
  });

  // HK433
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 32 },
      { item: { item: "create:brass_ingot" }, count: 22 },
      { item: { item: "minecraft:diamond" }, count: 5 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 8 },
      { item: { item: "minecraft:redstone" }, count: 5 },
      { item: { item: "minecraft:gold_ingot" }, count: 4 },
      { item: { tag: "minecraft:logs" }, count: 3 },
      { item: { item: "rainbowcompound:blazeite_ingot" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "cib:hk433",
      count: 1,
    },
  });

  // T91
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 30 },
      { item: { item: "create:brass_ingot" }, count: 20 },
      { item: { item: "minecraft:diamond" }, count: 5 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:iron_ingot" }, count: 8 },
      { item: { item: "minecraft:redstone" }, count: 5 },
      { item: { item: "minecraft:gold_ingot" }, count: 3 },
      { item: { tag: "minecraft:logs" }, count: 3 },
    ],
    result: {
      type: "gun",
      id: "cib:t91",
      count: 1,
    },
  });

  // ASVAL
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 33 },
      { item: { item: "create:brass_ingot" }, count: 23 },
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 9 },
      { item: { item: "minecraft:redstone" }, count: 6 },
      { item: { item: "minecraft:gold_ingot" }, count: 4 },
      { item: { tag: "minecraft:logs" }, count: 4 },
      { item: { item: "minecraft:netherite_ingot" }, count: 1 },
      { item: { item: "rainbowcompound:blazeite_ingot" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "cib:asval",
      count: 1,
    },
  });

  // MK18
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 31 },
      { item: { item: "create:brass_ingot" }, count: 21 },
      { item: { item: "minecraft:diamond" }, count: 5 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 8 },
      { item: { item: "minecraft:redstone" }, count: 5 },
      { item: { item: "minecraft:gold_ingot" }, count: 4 },
      { item: { tag: "minecraft:logs" }, count: 3 },
      { item: { item: "minecraft:quartz" }, count: 2 },
    ],
    result: {
      type: "gun",
      id: "cib:mk18",
      count: 1,
    },
  });

  // M16A4
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 32 },
      { item: { item: "create:brass_ingot" }, count: 22 },
      { item: { item: "minecraft:diamond" }, count: 5 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:iron_ingot" }, count: 8 },
      { item: { item: "minecraft:redstone" }, count: 5 },
      { item: { item: "minecraft:gold_ingot" }, count: 4 },
      { item: { tag: "minecraft:logs" }, count: 3 },
    ],
    result: {
      type: "gun",
      id: "cib:m16a4",
      count: 1,
    },
  });

  // K2
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 30 },
      { item: { item: "create:brass_ingot" }, count: 20 },
      { item: { item: "minecraft:diamond" }, count: 5 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 8 },
      { item: { item: "minecraft:redstone" }, count: 5 },
      { item: { item: "minecraft:gold_ingot" }, count: 3 },
      { item: { tag: "minecraft:logs" }, count: 3 },
    ],
    result: {
      type: "gun",
      id: "cib:k2",
      count: 1,
    },
  });

  // CS AK47
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 35 },
      { item: { item: "create:brass_ingot" }, count: 24 },
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 9 },
      { item: { item: "minecraft:redstone" }, count: 6 },
      { item: { item: "minecraft:gold_ingot" }, count: 4 },
      { item: { tag: "minecraft:logs" }, count: 4 },
      { item: { item: "minecraft:quartz" }, count: 2 },
    ],
    result: {
      type: "gun",
      id: "cib:cs_ak47",
      count: 1,
    },
  });

  // QBZ951
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 33 },
      { item: { item: "create:brass_ingot" }, count: 23 },
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 9 },
      { item: { item: "minecraft:redstone" }, count: 6 },
      { item: { item: "minecraft:gold_ingot" }, count: 4 },
      { item: { tag: "minecraft:logs" }, count: 4 },
      { item: { item: "minecraft:quartz" }, count: 2 },
    ],
    result: {
      type: "gun",
      id: "cib:qbz951",
      count: 1,
    },
  });

  // SIG552
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 34 },
      { item: { item: "create:brass_ingot" }, count: 24 },
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 9 },
      { item: { item: "minecraft:redstone" }, count: 6 },
      { item: { item: "minecraft:gold_ingot" }, count: 4 },
      { item: { tag: "minecraft:logs" }, count: 4 },
      { item: { item: "minecraft:quartz" }, count: 2 },
      { item: { item: "rainbowcompound:blazeite_ingot" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "cib:sig552",
      count: 1,
    },
  });

  // Type20
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 36 },
      { item: { item: "create:brass_ingot" }, count: 25 },
      { item: { item: "minecraft:diamond" }, count: 6 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 10 },
      { item: { item: "minecraft:redstone" }, count: 6 },
      { item: { item: "minecraft:gold_ingot" }, count: 5 },
      { item: { tag: "minecraft:logs" }, count: 4 },
      { item: { item: "minecraft:quartz" }, count: 2 },
      { item: { item: "minecraft:netherite_ingot" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "cib:type20",
      count: 1,
    },
  });

  // 9A91
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 32 },
      { item: { item: "create:brass_ingot" }, count: 22 },
      { item: { item: "minecraft:diamond" }, count: 5 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 8 },
      { item: { item: "minecraft:redstone" }, count: 5 },
      { item: { item: "minecraft:gold_ingot" }, count: 4 },
      { item: { tag: "minecraft:logs" }, count: 3 },
      { item: { item: "minecraft:netherite_ingot" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "cib:9a91",
      count: 1,
    },
  });

  // AR2 (鐗规畩澶勭悊锛?50%鍚庡洓鑸嶄簲鍏ュ彇鏁存暟)
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 48 },
      { item: { item: "create:brass_ingot" }, count: 33 },
      { item: { item: "minecraft:diamond" }, count: 8 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 12 },
      { item: { item: "minecraft:redstone" }, count: 8 },
      { item: { item: "minecraft:gold_ingot" }, count: 6 },
      { item: { tag: "minecraft:logs" }, count: 5 },
      { item: { item: "minecraft:quartz" }, count: 3 },
      { item: { item: "minecraft:netherite_ingot" }, count: 1 },
      { item: { item: "rainbowcompound:blazeite_ingot" }, count: 1 },
      { item: { item: "minecraft:blaze_rod" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "cib:ar2",
      count: 1,
    },
  });

  // 鏂板闇板脊鏋厤鏂?  // Origin12
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 18 },
      { item: { item: "create:brass_ingot" }, count: 18 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { tag: "minecraft:logs" }, count: 5 },
      { item: { item: "minecraft:diamond" }, count: 1 },
      { item: { item: "minecraft:iron_ingot" }, count: 5 },
      { item: { item: "minecraft:redstone" }, count: 3 },
    ],
    result: {
      type: "gun",
      id: "cib:origin12",
      count: 1,
    },
  });

  // Nova
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 20 },
      { item: { item: "create:brass_ingot" }, count: 19 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { tag: "minecraft:logs" }, count: 5 },
      { item: { item: "minecraft:diamond" }, count: 1 },
      { item: { item: "minecraft:iron_ingot" }, count: 5 },
      { item: { item: "minecraft:redstone" }, count: 3 },
      { item: { item: "minecraft:lapis_lazuli" }, count: 2 },
    ],
    result: {
      type: "gun",
      id: "cib:nova",
      count: 1,
    },
  });

  // 686
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 22 },
      { item: { item: "create:brass_ingot" }, count: 20 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { tag: "minecraft:logs" }, count: 6 },
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 6 },
      { item: { item: "minecraft:redstone" }, count: 4 },
      { item: { item: "minecraft:lapis_lazuli" }, count: 2 },
    ],
    result: {
      type: "gun",
      id: "cib:686",
      count: 1,
    },
  });

  // USAS12
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 24 },
      { item: { item: "create:brass_ingot" }, count: 22 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { tag: "minecraft:logs" }, count: 6 },
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 6 },
      { item: { item: "minecraft:redstone" }, count: 4 },
      { item: { item: "minecraft:lapis_lazuli" }, count: 3 },
      { item: { item: "minecraft:gold_ingot" }, count: 10 },
    ],
    result: {
      type: "gun",
      id: "cib:usas12",
      count: 1,
    },
  });

  // Widow
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 26 },
      { item: { item: "create:brass_ingot" }, count: 24 },
      { item: { item: "create:precision_mechanism" }, count: 2 },
      { item: { tag: "minecraft:logs" }, count: 7 },
      { item: { item: "minecraft:diamond" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 7 },
      { item: { item: "minecraft:redstone" }, count: 4 },
      { item: { item: "minecraft:lapis_lazuli" }, count: 3 },
      { item: { item: "minecraft:gold_ingot" }, count: 15 },
      { item: { item: "minecraft:netherite_ingot" }, count: 2 },
      { item: { item: "rainbowcompound:blazeite_ingot" }, count: 1 },
    ],
    result: {
      type: "gun",
      id: "cib:widow",
      count: 1,
    },
  });

  // 鏂板鍐查攱鏋厤鏂?  // EVO3
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 17 },
      { item: { item: "create:brass_ingot" }, count: 15 },
      { item: { item: "minecraft:diamond" }, count: 3 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:redstone" }, count: 5 },
      { item: { item: "minecraft:iron_ingot" }, count: 3 },
    ],
    result: {
      type: "gun",
      id: "cib:evo3",
      count: 1,
    },
  });

  // PPSh41
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 20 },
      { item: { item: "create:brass_ingot" }, count: 18 },
      { item: { item: "minecraft:diamond" }, count: 4 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:redstone" }, count: 6 },
      { item: { item: "minecraft:iron_ingot" }, count: 3 },
      { item: { tag: "minecraft:logs" }, count: 5 },
    ],
    result: {
      type: "gun",
      id: "cib:ppsh41",
      count: 1,
    },
  });

  // PM9
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 18 },
      { item: { item: "create:brass_ingot" }, count: 16 },
      { item: { item: "minecraft:diamond" }, count: 3 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:redstone" }, count: 5 },
      { item: { item: "minecraft:iron_ingot" }, count: 3 },
    ],
    result: {
      type: "gun",
      id: "cib:pm9",
      count: 1,
    },
  });

  // PP19
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 22 },
      { item: { item: "create:brass_ingot" }, count: 19 },
      { item: { item: "minecraft:diamond" }, count: 4 },
      { item: { item: "create:precision_mechanism" }, count: 1 },
      { item: { item: "minecraft:redstone" }, count: 7 },
      { item: { item: "minecraft:iron_ingot" }, count: 4 },
      { item: { tag: "minecraft:logs" }, count: 3 },
    ],
    result: {
      type: "gun",
      id: "cib:pp19",
      count: 1,
    },
  });

  // 鏂板鏈烘灙閰嶆柟
  // MG3
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 38 },
      { item: { item: "create:brass_ingot" }, count: 46 },
      { item: { item: "minecraft:diamond" }, count: 20 },
      { item: { item: "create:precision_mechanism" }, count: 4 },
      { item: { item: "minecraft:netherite_ingot" }, count: 6 },
      { item: { item: "rainbowcompound:blazeite_ingot" }, count: 2 },
      { item: { item: "rainbowcompound:glowstoneite_ingot" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 8 },
      { item: { item: "minecraft:redstone" }, count: 6 },
    ],
    result: {
      type: "gun",
      id: "cib:mg3",
      count: 1,
    },
  });

  // PKP
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 40 },
      { item: { item: "create:brass_ingot" }, count: 49 },
      { item: { item: "minecraft:diamond" }, count: 22 },
      { item: { item: "create:precision_mechanism" }, count: 5 },
      { item: { item: "minecraft:netherite_ingot" }, count: 7 },
      { item: { item: "rainbowcompound:blazeite_ingot" }, count: 3 },
      { item: { item: "rainbowcompound:glowstoneite_ingot" }, count: 2 },
      { item: { item: "minecraft:iron_ingot" }, count: 9 },
      { item: { item: "minecraft:redstone" }, count: 6 },
    ],
    result: {
      type: "gun",
      id: "cib:pkp",
      count: 1,
    },
  });

  // Mini
  event.custom({
    type: "tacz:gun_smith_table_crafting",
    materials: [
      { item: { item: "alloyed:steel_ingot" }, count: 42 },
      { item: { item: "create:brass_ingot" }, count: 51 },
      { item: { item: "minecraft:diamond" }, count: 23 },
      { item: { item: "create:precision_mechanism" }, count: 6 },
      { item: { item: "minecraft:netherite_ingot" }, count: 8 },
      { item: { item: "rainbowcompound:blazeite_ingot" }, count: 4 },
      { item: { item: "rainbowcompound:glowstoneite_ingot" }, count: 2 },
      { item: { item: "rainbowcompound:obsidianite_ingot" }, count: 1 },
      { item: { item: "minecraft:iron_ingot" }, count: 9 },
      { item: { item: "minecraft:redstone" }, count: 7 },
      { item: { item: "minecraft:gold_ingot" }, count: 10 },
    ],
    result: {
      type: "gun",
      id: "cib:mini",
      count: 1,
    },
  });

})


ServerEvents.recipes((event) => {
  event.remove({ id: 'cib:gun/usp' }),
    event.remove({ id: 'cib:gun/r8' }),
    event.remove({ id: 'cib:gun/qsz92' }),
    event.remove({ id: 'cib:gun/type14' }),
    event.remove({ id: 'cib:gun/ppk' }),
    event.remove({ id: 'cib:gun/p250' }),
    event.remove({ id: 'cib:gun/g18c' }),
    event.remove({ id: 'cib:gun/g19' }),
    event.remove({ id: 'cib:gun/svd' }),
    event.remove({ id: 'cib:gun/type38' }),
    event.remove({ id: 'cib:gun/qbu88' }),
    event.remove({ id: 'cib:gun/ssg08' }),
    event.remove({ id: 'cib:gun/sv98' }),
    event.remove({ id: 'cib:gun/cs_awp' }),
    event.remove({ id: 'cib:gun/m99' }),
    event.remove({ id: 'cib:gun/type73' }),
    event.remove({ id: 'cib:gun/negev' }),
    event.remove({ id: 'cib:gun/type11' }),
    event.remove({ id: 'cib:gun/ots14' }),
    event.remove({ id: 'cib:gun/la89' }),
    event.remove({ id: 'cib:gun/fal' }),
    event.remove({ id: 'cib:gun/qbz192' }),
    event.remove({ id: 'cib:gun/galil' }),
    event.remove({ id: 'cib:gun/hk433' }),
    event.remove({ id: 'cib:gun/t91' }),
    event.remove({ id: 'cib:gun/asval' }),
    event.remove({ id: 'cib:gun/mk18' }),
    event.remove({ id: 'cib:gun/m16a4' }),
    event.remove({ id: 'cib:gun/k2' }),
    event.remove({ id: 'cib:gun/cs_ak47' }),
    event.remove({ id: 'cib:gun/qbz951' }),
    event.remove({ id: 'cib:gun/sig552' }),
    event.remove({ id: 'cib:gun/type20' }),
    event.remove({ id: 'cib:gun/9a91' }),
    event.remove({ id: 'cib:gun/ar2' }),
    event.remove({ id: 'cib:gun/origin12' }),
    event.remove({ id: 'cib:gun/nova' }),
    event.remove({ id: 'cib:gun/686' }),
    event.remove({ id: 'cib:gun/usas12' }),
    event.remove({ id: 'cib:gun/widow' }),
    event.remove({ id: 'cib:gun/evo3' }),
    event.remove({ id: 'cib:gun/ppsh41' }),
    event.remove({ id: 'cib:gun/pm9' }),
    event.remove({ id: 'cib:gun/pp19' }),
    event.remove({ id: 'cib:gun/mg3' }),
    event.remove({ id: 'cib:gun/pkp' }),
    event.remove({ id: 'cib:gun/mini' })




})

ServerEvents.recipes(event => {
  event.remove({ id: 'createimmersivetacz:guns/smg' })
  event.custom({
    "type": "create:mechanical_crafting",
    "key": {
      "B": {
        "item": "createimmersivetacz:gunbarrel"
      },
      "P": {
        "item": "create:brass_ingot"
      },
      "F": {
        "item": "createimmersivetacz:firing_mechanism"
      },
      "I": {
        "item": "minecraft:diamond"
      },
      "T": {
        "item": "createimmersivetacz:gun_trigger"
      },
      "W": {
        "item": "alloyed:steel_ingot"
      }
    },
    "pattern": [
      "BPFI",
      " TW "
    ],
    "result": {
      "id": "tacz:modern_kinetic_gun",
      "count": 1,
      "components": {
        "minecraft:custom_data": {
          "GunId": "create_armorer:smg_auto_crank",
          "GunFireMode": "AUTO"
        }
      }
    }
  })



  event.remove({ id: 'createimmersivetacz:guns/roller' })
  event.custom({
    "type": "create:mechanical_crafting",
    "key": {
      "B": {
        "item": "createimmersivetacz:gunbarrel"
      },
      "P": {
        "item": "create:precision_mechanism"
      },
      "F": {
        "item": "createimmersivetacz:firing_mechanism"
      },
      "Y": {
        "item": "create:flywheel"
      },
      "I": {
        "item": "alloyed:steel_ingot"
      },
      "T": {
        "item": "createimmersivetacz:gun_trigger"
      },
      "W": {
        "item": "minecraft:diamond"
      }
    },
    "pattern": [
      "BPFFYI",
      "   TW "
    ],
    "result": {
      "id": "tacz:modern_kinetic_gun",
      "count": 1,
      "components": {
        "minecraft:custom_data": {
          "GunId": "create_armorer:rifle_assult_roller",
          "GunFireMode": "AUTO"
        }
      }
    }
  })

  event.remove({ id: 'createimmersivetacz:guns/assault_rifle' })
  event.custom({
    "type": "create:mechanical_crafting",
    "key": {
      "B": {
        "item": "createimmersivetacz:gunbarrel"
      },
      "P": {
        "item": "create:precision_mechanism"
      },
      "F": {
        "item": "createimmersivetacz:firing_mechanism"
      },
      "I": {
        "item": "alloyed:steel_ingot"
      },
      "T": {
        "item": "createimmersivetacz:gun_trigger"
      },
      "W": {
        "item": "minecraft:diamond"
      }
    },
    "pattern": [
      "BPFI",
      " TW "
    ],
    "result": {
      "id": "tacz:modern_kinetic_gun",
      "count": 1,
      "components": {
        "minecraft:custom_data": {
          "GunId": "create_armorer:rifle_assult_crane",
          "GunFireMode": "AUTO"
        }
      }
    }
  })

  event.remove({ id: 'createimmersivetacz:guns/grenade_launcher' })
  event.custom({
    "type": "create:mechanical_crafting",
    "key": {
      "B": {
        "item": "createimmersivetacz:gunbarrel"
      },
      "C": {
        "item": "rainbowcompound:blazeite_ingot"
      },
      "F": {
        "item": "createimmersivetacz:firing_mechanism"
      },
      "T": {
        "item": "createimmersivetacz:gun_trigger"
      },
      "W": {
        "item": "minecraft:netherite_ingot"
      }
    },
    "pattern": [
      "BBBCFC",
      "   WTW"
    ],
    "result": {
      "id": "tacz:modern_kinetic_gun",
      "count": 1,
      "components": {
        "minecraft:custom_data": {
          "GunId": "create_armorer:gl_revolver_devastator",
          "GunFireMode": "SEMI"
        }
      }
    }
  })

  event.remove({ id: 'createimmersivetacz:guns/field_gun' })
  event.custom({
    "type": "create:mechanical_crafting",
    "key": {
      "B": {
        "item": "createimmersivetacz:gunbarrel"
      },
      "C": {
        "item": "create:cogwheel"
      },
      "F": {
        "item": "createimmersivetacz:firing_mechanism"
      },
      "I": {
        "item": "rainbowcompound:netherstar_ingot"
      },
      "T": {
        "item": "createimmersivetacz:gun_trigger"
      },
      "W": {
        "item": "minecraft:netherite_ingot"
      }
    },
    "pattern": [
      " BBB   ",
      "BBBBCFI",
      "   WT W"
    ],
    "result": {
      "id": "tacz:modern_kinetic_gun",
      "count": 1,
      "components": {
        "minecraft:custom_data": {
          "GunId": "create_armorer:cannon_40mm_salamander",
          "GunFireMode": "SEMI"
        }
      }
    }
  })

  event.remove({ id: 'createimmersivetacz:guns/lmg' })
  event.custom({
    "type": "create:mechanical_crafting",
    "key": {
      "B": {
        "item": "createimmersivetacz:gunbarrel"
      },
      "O": {
        "item": "create:brass_block"
      },
      "F": {
        "item": "createimmersivetacz:firing_mechanism"
      },
      "I": {
        "item": "minecraft:netherite_ingot"
      },
      "C": {
        "item": "create:flywheel"
      },
      "T": {
        "item": "createimmersivetacz:gun_trigger"
      },
      "W": {
        "item": "minecraft:diamond"
      }
    },
    "pattern": [
      "BOOFI",
      " CTW "
    ],
    "result": {
      "id": "tacz:modern_kinetic_gun",
      "count": 1,
      "components": {
        "minecraft:custom_data": {
          "GunId": "create_armorer:mg_platemag_flywheel",
          "GunFireMode": "AUTO"
        }
      }
    }
  })
})