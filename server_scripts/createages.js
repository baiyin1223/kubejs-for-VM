ServerEvents.recipes(event => {
  // Andesite Machine 切石机配方
  event.stonecutting('create:andesite_casing', 'createages:andesite_machine')
  event.stonecutting('create:stock_ticker', 'createages:andesite_machine')
  event.stonecutting('create:item_vault', 'createages:andesite_machine')
  event.stonecutting('create_connected:six_way_gearbox', 'createages:andesite_machine')
  event.stonecutting('create:repackager', 'createages:andesite_machine')
  event.stonecutting('create_connected:encased_chain_cogwheel', 'createages:andesite_machine')
  event.stonecutting('create_connected:parallel_gearbox', 'createages:andesite_machine')
  event.stonecutting('create:clutch', 'createages:andesite_machine')
  event.stonecutting('4x create:encased_chain_drive', 'createages:andesite_machine')
  event.stonecutting('4x create:chute', 'createages:andesite_machine')
  event.stonecutting('create:millstone', 'createages:andesite_machine')
  event.stonecutting('create:water_wheel', 'createages:andesite_machine')
  event.stonecutting('create:large_water_wheel', 'createages:andesite_machine')
  event.stonecutting('9x create:cogwheel', 'createages:andesite_machine')
  event.stonecutting('5x create:large_cogwheel', 'createages:andesite_machine')
  event.stonecutting('create:mechanical_drill', 'createages:andesite_machine')
  event.stonecutting('create:encased_fan', 'createages:andesite_machine')
  event.stonecutting('create:andesite_funnel', 'createages:andesite_machine')
  event.stonecutting('create:mechanical_plough', 'createages:andesite_machine')
  event.stonecutting('create:stock_link', 'createages:andesite_machine')
  event.stonecutting('create:chain_conveyor', 'createages:andesite_machine')
  event.stonecutting('create:package_frogport', 'createages:andesite_machine')
  event.stonecutting('create:packager', 'createages:andesite_machine')
  event.stonecutting('create:mechanical_saw', 'createages:andesite_machine')
  event.stonecutting('create:mechanical_harvester', 'createages:andesite_machine')
  event.stonecutting('create:item_hatch', 'createages:andesite_machine')
  event.stonecutting('create:portable_storage_interface', 'createages:andesite_machine')
  event.stonecutting('create:depot', 'createages:andesite_machine')
  event.stonecutting('create:basin', 'createages:andesite_machine')
  event.stonecutting('create:gearshift', 'createages:andesite_machine')
  event.stonecutting('2x create:display_board', 'createages:andesite_machine')
  event.stonecutting('create:weighted_ejector', 'createages:andesite_machine')
  event.stonecutting('create:mechanical_mixer', 'createages:andesite_machine')
  event.stonecutting('create_mobile_packages:bee_port', 'createages:andesite_machine')
  event.stonecutting('create:gearbox', 'createages:andesite_machine')
  event.stonecutting('16x createadditionallogistics:lazy_shaft', 'createages:andesite_machine')
  event.stonecutting('9x createadditionallogistics:lazy_cogwheel', 'createages:andesite_machine')
  event.stonecutting('5x createadditionallogistics:lazy_large_cogwheel', 'createages:andesite_machine')

  // Brass Machine 切石机配方
  event.stonecutting('create:rotation_speed_controller', 'createages:brass_machine')
  event.stonecutting('create:deployer', 'createages:brass_machine')
  event.stonecutting('create:mechanical_arm', 'createages:brass_machine')
  event.stonecutting('create:brass_funnel', 'createages:brass_machine')
  event.stonecutting('create:brass_tunnel', 'createages:brass_machine')
  event.stonecutting('create:stockpile_switch', 'createages:brass_machine')
  event.stonecutting('create:smart_chute', 'createages:brass_machine')
  event.stonecutting('create_connected:inventory_access_port', 'createages:brass_machine')
  event.stonecutting('create:content_observer', 'createages:brass_machine')
  event.stonecutting('create:mechanical_crafter', 'createages:brass_machine')
  event.stonecutting('create_connected:brass_gearbox', 'createages:brass_machine')
  event.stonecutting('create_connected:kinetic_bridge', 'createages:brass_machine')
  event.stonecutting('create:sequenced_gearshift', 'createages:brass_machine')
  event.stonecutting('create_connected:kinetic_battery', 'createages:brass_machine')
  event.stonecutting('createadditionallogistics:cash_register', 'createages:brass_machine')
  event.stonecutting('createadditionallogistics:package_accelerator', 'createages:brass_machine')
  event.stonecutting('2x createadditionallogistics:flexible_shaft', 'createages:brass_machine')

  // Copper Machine 切石机配方
  event.stonecutting('fluidlogistics:multi_fluid_tank', 'createages:brass_machine')
  event.stonecutting('fluidlogistics:smart_faucet', 'createages:copper_machine')
  event.stonecutting('fluidlogistics:smart_hopper', 'createages:copper_machine')
  event.stonecutting('create:smart_fluid_pipe', 'createages:copper_machine')
  event.stonecutting('2x create:mechanical_pump', 'createages:copper_machine')
  event.stonecutting('create:item_drain', 'createages:copper_machine')
  event.stonecutting('create:fluid_tank', 'createages:copper_machine')
  event.stonecutting('create:fluid_valve', 'createages:copper_machine')
  event.stonecutting('4x create:fluid_pipe', 'createages:copper_machine')
  event.stonecutting('create:hose_pulley', 'createages:copper_machine')
  event.stonecutting('2x create:copper_valve_handle', 'createages:copper_machine')
  event.stonecutting('create:portable_fluid_interface', 'createages:copper_machine')
  event.stonecutting('create:spout', 'createages:copper_machine')
  event.stonecutting('create:steam_whistle', 'createages:copper_machine')
  event.stonecutting('fluidlogistics:fluid_transporter', 'createages:copper_machine')
  event.stonecutting('fluidlogistics:fluid_packager', 'createages:copper_machine')
  event.stonecutting('fluidlogistics:fluid_pump', 'createages:copper_machine')
  event.stonecutting('fluidlogistics:multi_fluid_access_port', 'createages:brass_machine')

  const create = event.recipes.create
  //'createages:iron_mechanism'冲压配方
  create.pressing('createages:iron_mechanism', 'create:propeller')
  //createages:andesite_machine组装配方
  create.deploying('createages:andesite_machine', ['create_compressed:cogwheel_block', 'createages:iron_mechanism'])
  //createages:brass_machine序列组装配方
  const incomplete1 = 'createages:incomplete_brass_mechine'
  create.sequenced_assembly("createages:brass_machine",
    'create:brass_casing',
    [
      create.deploying(incomplete1, [incomplete1, 'createages:iron_mechanism']),
      create.deploying(incomplete1, [incomplete1, 'create:precision_mechanism']),
      create.deploying(incomplete1, [incomplete1, 'create:electron_tube'])
    ]
  )
    .transitionalItem(incomplete1)
    .loops(1)
  //'createages:copper_mechanism'序列组装配方
  const incomplete2 = 'createages:incomplete_copper_mechanism'
  create.sequenced_assembly('createages:copper_mechanism',
    'minecraft:copper_ingot',
    [
      create.deploying(incomplete2, [incomplete2, 'create:copper_sheet']),
      create.deploying(incomplete2, [incomplete2, 'create:iron_sheet']),
      create.deploying(incomplete2, [incomplete2, 'minecraft:gold_nugget']),
      create.pressing(incomplete2, incomplete2)
    ]
  )
    .transitionalItem(incomplete2)
    .loops(2)
  //createages:copper_machine组装配方
  create.deploying('createages:copper_machine', ['create:copper_casing', 'createages:copper_mechanism'])
});
