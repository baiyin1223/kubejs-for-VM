// ============================================
// Capsule 模组配方 - 1.21 Data Components 格式
// 所有自定义数据存储在 minecraft:custom_data 组件中
// ============================================

ServerEvents.recipes(event => {
    var create = event.recipes.create
    var trans = 'kubejs:uncompleted_capsule'
    var prefix = 'config/capsule/vampire_mechanic/'
    var i, c, itemStr, deploySteps

    event.remove({ mod: 'capsule' })

    var capsules = [
        {
            name: '糖果圣诞小屋',
            author: '⁽⁽ଘ( ˙꒳˙ )ଓ⁾⁾',
            color: 14614914,
            dyedColor: 255255255,
            label: 'tangguoshengdanxiaowu.nbt',
            base: 'ars_nouveau:arcane_core',
            materials: ['minecraft:snow_block', 'baiyin:blood_crystal', 'minecraft:sweet_berries', 'minecraft:mangrove_propagule', 'minecraft:diamond']
        },
        {
            name: '红木樱花小屋',
            author: '我的世界江忍',
            color: 12324325,
            dyedColor: 255102178,
            label: 'hongmuyinghuaxiaowu.nbt',
            base: 'ars_nouveau:arcane_core',
            materials: ['baiyin:blood_crystal', 'minecraft:cherry_sapling', 'minecraft:mangrove_propagule', 'minecraft:flower_pot', 'minecraft:diamond']
        },
        {
            name: '樱花塔',
            author: '....',
            color: 15014325,
            dyedColor: 150150178,
            label: 'yinghuata.nbt',
            base: 'minecraft:beacon',
            materials: ['baiyin:blood_crystal', 'minecraft:cherry_sapling', 'minecraft:pink_stained_glass', 'minecraft:iron_block', 'minecraft:diamond']
        },
        {
            name: '你干嘛哎哟',
            author: '清华落榜生',
            color: 25150153,
            dyedColor: 178150150,
            label: 'niganmaaiyo.nbt',
            base: 'ars_nouveau:arcane_core',
            materials: ['minecraft:white_wool', 'minecraft:egg', 'minecraft:egg', 'baiyin:blood_crystal', 'minecraft:diamond']
        },
        {
            name: '樱花木紫水晶小屋',
            author: 'Z',
            color: 155102255,
            dyedColor: 255102202,
            label: 'yinghuamuzishuijingxiaowu.nbt',
            base: 'ars_nouveau:arcane_core',
            materials: ['minecraft:amethyst_block', 'minecraft:cherry_sapling', 'minecraft:cherry_leaves', 'baiyin:blood_crystal', 'minecraft:diamond']
        },
        {
            name: '林樱小屋',
            author: '茯茯角',
            color: 155102155,
            dyedColor: 55102202,
            label: 'linyinxiaowu.nbt',
            base: 'ars_nouveau:arcane_core',
            materials: ['minecraft:smooth_stone', 'minecraft:cherry_sapling', 'minecraft:crimson_fungus', 'baiyin:blood_crystal', 'minecraft:diamond']
        },
        {
            name: '蒸汽朋克钟楼',
            author: '-404notfound',
            color: 5520255,
            dyedColor: 155202002,
            label: 'zhengqipengkezhonglou.nbt',
            base: 'ars_nouveau:arcane_core',
            materials: ['minecraft:oxidized_copper', 'minecraft:cobbled_deepslate', 'minecraft:acacia_sapling', 'baiyin:blood_crystal', 'minecraft:diamond']
        },
        {
            name: '中世纪幻想风工会',
            author: '我的世界江忍',
            color: 5520055,
            dyedColor: 255102102,
            label: 'zhongshijihuanxiangfenggonghui.nbt',
            base: 'ars_nouveau:arcane_core',
            materials: ['minecraft:spruce_sapling', 'minecraft:birch_sapling', 'minecraft:cobbled_deepslate', 'baiyin:blood_crystal', 'minecraft:diamond']
        },
        {
            name: '天青石幻想风铁匠铺',
            author: '游墓里的猫',
            color: 15520055,
            dyedColor: 155202202,
            label: 'tianqingshihuanxiangfengtiejiangpu.nbt',
            base: 'ars_nouveau:arcane_core',
            materials: ['minecraft:prismarine_bricks', 'minecraft:calcite', 'minecraft:lapis_block', 'baiyin:blood_crystal', 'minecraft:diamond']
        },
        {
            name: '月牙小屋',
            author: '.',
            color: 255178105,
            dyedColor: 255178202,
            label: 'yueyaxiaowu.nbt',
            base: 'ars_nouveau:arcane_core',
            materials: ['minecraft:stone_bricks', 'minecraft:spruce_sapling', 'minecraft:oak_sapling', 'baiyin:blood_crystal', 'minecraft:diamond']
        }
    ]

    for (i = 0; i < capsules.length; i++) {
        c = capsules[i]
        itemStr = 'capsule:capsule['
            + 'minecraft:custom_data={'
            + 'state:5,size:11,'
            + 'color:' + c.color + ','
            + 'label:"' + c.label + '",'
            + 'author:"' + c.author + '",'
            + 'structureName:"' + prefix + c.label + '",'
            + 'oneUse:1b,isReward:1b,canRotate:1b'
            + '},'
            + "minecraft:custom_name='{\"text\":\"一次性 «" + c.name + "» 胶囊\"}',"
            + 'minecraft:dyed_color={rgb:' + c.dyedColor + ',show_in_tooltip:true},'
            + 'minecraft:repair_cost=0'
            + ']'

        deploySteps = []
        deploySteps.push(create.deploying(trans, [trans, c.materials[0]]))
        deploySteps.push(create.deploying(trans, [trans, c.materials[1]]))
        deploySteps.push(create.deploying(trans, [trans, c.materials[2]]))
        deploySteps.push(create.deploying(trans, [trans, c.materials[3]]))
        deploySteps.push(create.deploying(trans, [trans, c.materials[4]]))

        create.sequenced_assembly(Item.of(itemStr), c.base, deploySteps)
            .transitionalItem(trans)
            .loops(16)
    }
})
