ServerEvents.recipes(event=> {
    event.remove({id:'northstar:crafting/telescope'})

    const {create} = event.recipes

    create.mechanical_crafting('northstar:telescope',
        [
            ' AA    ',
            ' ABC   ',
            '  CAC  ',
            '   CCC ',
            '   DCEF',
            '   G FH',
            '  GGG  ',
            ' G G G ',
            'G  G  G'
        ],
        {
            A:'northstar:polished_amethyst',
            B:'baiyin:starrysky_pass',
            C:'create:brass_block',
            D:'baiyin:toplevel_engineering_notes',
            E:'baiyin:toplevel_magic_notes',
            F:'rainbowcompound:netherstar_ingot',
            G:'rainbowcompound:obsidianite_stick',
            H:'baiyin:thoughts_on_starrysky'
        }
    )
    create.compacting('northstar:raw_tungsten_ore','2x northstar:mercury_stone').superheated()
    create.mixing(Fluid.of('northstar:methane',50),[Fluid.of('northstar:hydrocarbon',100),'5x minecraft:coal']).superheated()
})