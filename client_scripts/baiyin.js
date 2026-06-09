// ==========================================
// 静态 Tooltip (不需要 Client.player)
// ==========================================
ItemEvents.modifyTooltips(event => {
    event.add('baiyin:epic_blood_crystal', [Text.of("可用于右键对女仆使用，设置女仆血值为无限（持续现实时间1天，离线仍然计时）。或者用于额外领主等级\u201c吸血之森\u201d技能消耗")])
    event.add('baiyin:starrysky_pass', [Text.of("一把蕴含神秘力量的'钥匙'").red()])
    event.add('baiyin:human_watch', [Text.of("主手持shift + 右键使用，将你变为§a人类§r。注意，需要重新分配技能点")])
    event.add("baiyin:vampire_watch", [Text.of("主手持shift + 右键使用，将你变为§4血族君主§r。注意，需要重新分配技能点")])
    event.add("baiyin:hunter_watch", [Text.of("主手持shift + 右键使用，将你变为§b猎人准将§r。注意，需要重新分配技能点")])
    event.add("baiyin:werewolf_watch", [Text.of("主手持shift + 右键使用，将你变为§3阿尔法狼人§r。注意，需要重新分配技能点")])
    event.add('baiyin:final_watch', [Text.of("主手持shift + 左键使用，将你依次变为§a人类§r，§4血族君主§r，§b猎人准将§r，§3阿尔法狼人§r。注意，需要重新分配技能点")])
    event.add('baiyin:enddragon_cube', [Text.of('（完成星空章节任务后可获取）')])
    event.add("baiyin:raffle_ticket_fragment", [Text.of("用于合成抽奖券，抽奖券在任务书中抽奖")])
    event.add("baiyin:raffle_ticket_common", [Text.of("用于抽取§a普通奖池§r，或者合成高一级抽奖券")])
    event.add("baiyin:raffle_ticket_rare", [Text.of("用于抽取§b稀有奖池§r，或者合成高、低一级抽奖券")])
    event.add("baiyin:raffle_ticket_epic", [Text.of("用于抽取§d史诗奖池§r，或者合成低一级抽奖券")])
    event.add("baiyin:raffle_ticket_legendary", [Text.of("用于抽取§4传§r§6说§r§a奖§r§b池§r，或者合成低一级抽奖券")])
    event.add("baiyin:steam_source_emblem", [
        Text.of("按住shift右键使用，将你的血族/猎人/狼人等级提高1级"),
        Text.of("请注意你已经加入一个派系，且等级小于14级，§a否则消耗后不会生效！！")
    ])
    event.add("baiyin:insecticide", [Text.of("按住shift右键使用并消耗，禁用世界中蟑螂、苍蝇、洞穴蜈蚣、绯红蚊子的生成")])
    event.add("baiyin:purifier", [Text.of("按住shift右键使用并消耗，移除 除虫灭绝剂的效果，让蟑螂、苍蝇、洞穴蜈蚣、绯红蚊子正常生成")])
    event.add('baiyin:empty_end_container', [Text.of("（副手持\u201c终末能量块\u201d，主手持该物品右键末影龙，将吸收并超度末影龙的灵魂\u201d）")])

    // 为所有 dynamicTooltips 注册 dynamic 动作（必须先注册才能生效）
    var dynamicItems = [
        'baiyin:thoughts_on_starrysky',
        'baiyin:toplevel_magic_notes',
        'baiyin:rose_invitation',
        'baiyin:bloody_ring',
        'baiyin:starrysky_pass',
        'baiyin:toplevel_engineering_notes',
        'baiyin:end_container'
    ]
    dynamicItems.forEach(function (itemId) {
        event.modify(itemId, function (builder) {
            builder.dynamic(itemId)
        })
    })
})

// ==========================================
// 动态 Tooltip (需要 Client.player 或 shift 检测)
// ==========================================

//  - 需要 Client.player.username 和 shift
ItemEvents.dynamicTooltips('baiyin:thoughts_on_starrysky', event => {
    event.add([Text.of("一位生命巅峰存在观星所得，来自" + Client.player.username).red()])
    if (event.shift) {
        event.add([
            Text.of('我和这个世界上的生物格格不入，在我到达生命巅峰视角之后，我能够看到这个世界的本质'),
            Text.of('这个世界创造了很多生命，有可爱的动物、有人类、有吸血鬼、也有那些怪物，但唯独  没有我'),
            Text.of('我又前往下界、天境、暮色森林、末地，毫无疑问，这些地方创造出来时同样没有我'),
            Text.of('我究竟来自何方？这世界只能算是我的容身之处，虽然我已经几乎被它彻底改变，但我仍然不属于这里'),
            Text.of('我想到一个这个世界生物从来没有去过的地方————星空，我要去那里！我要到那些星星上去看看！'),
            Text.of('我决定结合机械与魔法的力量，创造一种观星装置，以此定位几颗较近的星星，然后，创造一种机械，前去一探究竟！！')
        ])
    } else {
        event.add([Text.of("按住shift显示详细内容")])
    }
})

// 顶级魔法笔记 - 需要 Client.player.username 和 shift
ItemEvents.dynamicTooltips('baiyin:toplevel_magic_notes', event => {
    event.add([Text.of("一份无与伦比的魔法笔记，来自" + Client.player.username).red()])
    if (event.shift) {
        event.add([
            Text.of('序'),
            Text.of('§d此册蕴星轨之秘，纳万法之枢。星尘落纸，咒文自生，涵万物之源，得行万法§m芝士§r§d§l之事'),
            Text.of('......')
        ])
    } else {
        event.add([Text.of("按住shift显示详细内容")])
    }
})

// 蔷薇邀请函
ItemEvents.dynamicTooltips('baiyin:rose_invitation', event => {
    event.add([
        Text.of("§d蔷薇诗电竞邀请函§r，赞助者韩严肃"),
        Text.of("佩戴后在主世界每个游戏日(必须亲自度过日出后的那一刻哦)"),
        Text.of("获得5个人类心脏"),
        Text.of("§3同时有50%概率获得普通抽奖券"),
        Text.of("§b20%概率获得稀有抽奖券"),
        Text.of("§d10%概率获得史诗抽奖券"),
        Text.of("§e1%概率获得传说抽奖券！")
    ])
})

// 血戒
ItemEvents.dynamicTooltips('baiyin:bloody_ring', event => {
    event.add([
        Text.of("§a夜晚时（非主世界维度则一直生效）：玩家每击杀5个生物，获得20秒生命恢复Ⅱ、20秒力量Ⅱ"),
        Text.of("§c如果玩家为吸血鬼，那么将额外恢复满饮血值！"),
        Text.of("(感谢韩严肃的赞助)")
    ])
})

// 星空通行证 - shift 检测
ItemEvents.dynamicTooltips('baiyin:starrysky_pass', event => {
    if (event.shift) {
        event.add([Text.of('末影龙不止占据着终末之地，它还守护着一处\u2018门户\u2019，你从末影龙死后散逸的能量中提取出了此物，它或许可以制作为某种仪器的核心')])
    } else {
        event.add([Text.of("按住shift显示详细内容")])
    }
})

// 顶级工程笔记 - 需要 Client.player.username 和 shift
ItemEvents.dynamicTooltips('baiyin:toplevel_engineering_notes', event => {
    event.add([Text.of("一份无与伦比的机械笔记，来自" + Client.player.username).red()])
    if (event.shift) {
        event.add([
            Text.of('序'),
            Text.of('§6钢轮啮黄道之律，汽管吐混沌之息。此册镌蒸机秘枢，藏§m蟹黄§r§6§l械魂§r§6真义,可窥寰宇之工'),
            Text.of('......')
        ])
    } else {
        event.add([Text.of("按住shift显示详细内容")])
    }
})

// 终末容器 - 需要 Client.player.username
ItemEvents.dynamicTooltips('baiyin:end_container', event => {
    event.add([
        Text.of("§d如今，末影龙终于因你：" + Client.player.username + "§d解脱于无尽疯狂的折磨！"),
        Text.of("终末容器中剩余了一些强大力量，或许可以用来制作一种武器......")
    ])
})
// ==========================================
// 按键事件 - 使用 KubeJS 7 原生 KeyBindEvents.pressed
// 替代旧版 ClientEvents.tick + global.lordExtraKey.consumeClick()
// ==========================================
KeyBindEvents.pressed('lord_extra_teleport', event => {
    if (Client.screen) return; // 有 GUI 打开时不处理
    event.player.sendData("lordExtraKey.teleport");
});

KeyBindEvents.pressed('lord_extra_active', event => {
    if (Client.screen) return; // 有 GUI 打开时不处理
    event.player.sendData("lordExtraKey.active");
});
