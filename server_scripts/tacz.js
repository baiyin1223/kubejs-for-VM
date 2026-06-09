ServerEvents.recipes(event => {
  event.remove({ id: 'create_armorer:create_workbench' })
  event.remove({ mod: 'create_armorer' })
  // createimmersivetacz broken filling recipes (invalid fluid_stack format in JAR)
  event.remove({ output: 'createimmersivetacz:rimmed_blunt_ap_casing', type: 'create:filling' })
  event.remove({ output: 'createimmersivetacz:gernade_casing', type: 'create:filling' })
  event.remove({ output: 'createimmersivetacz:slap_casing', type: 'create:filling' })
  event.remove({ output: 'createimmersivetacz:twelve_gauge_shell', type: 'create:filling' })
  event.remove({ output: 'createimmersivetacz:40mmhe_casing', type: 'create:filling' })
  event.remove({ output: 'createimmersivetacz:pneumatic_pistol_casing', type: 'create:filling' })
  event.remove({ id: 'tacz:gun_smith_table' })
  event.remove({ id: 'cib:cib_printer_parts' })
  event.remove({ id: 'cib:attachments/change' })

  event.recipes.create.mechanical_crafting('tacz:gun_smith_table',
    [
      "AABAA",
      "AC CA",
      "A D A",
      "EEFEE",
      "E G E"
    ],
    {
      A: "minecraft:iron_ingot",
      B: "ars_nouveau:source_gem_block",
      C: "minecraft:diamond",
      D: "create:deployer",
      E: "alloyed:steel_block",
      F: "create:brass_block",
      G: "baiyin:tacztable_ticket"
    }
  )


})