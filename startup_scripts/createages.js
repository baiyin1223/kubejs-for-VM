StartupEvents.registry("item", (event) => {

  event.create("createages:iron_mechanism");
  event.create("createages:copper_mechanism");
  event.create("createages:incomplete_brass_mechine");
  event.create("createages:incomplete_copper_mechanism");
});

StartupEvents.registry('block', event => {
  event.create('createages:andesite_machine')
    .displayName('Andesite Machine')
    .soundType('stone')
    .notSolid()
    .hardness(0)
    .tagBlock('kubejs:create_machines')
    .tagBlock('create:wrench_pickup')
    .item(itm => itm.maxStackSize(64))

  event.create('createages:copper_machine')
    .displayName('Copper Machine')
    .soundType('stone')
    .notSolid()
    .hardness(0)
    .tagBlock('kubejs:create_machines')
    .tagBlock('create:wrench_pickup')
    .item(itm => itm.maxStackSize(64))

  event.create('createages:brass_machine')
    .displayName('Brass Machine')
    .soundType('stone')
    .notSolid()
    .hardness(0)
    .tagBlock('kubejs:create_machines')
    .tagBlock('create:wrench_pickup')
    .item(itm => itm.maxStackSize(64))
})