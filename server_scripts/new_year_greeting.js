// PlayerEvents.loggedIn(event => {
//     // 获取当前系统时间
//     const now = new Date();
//     const year = now.getFullYear();
//     const month = now.getMonth() + 1; // 月份从0开始，所以需要+1
//     const day = now.getDate();
    
//     // 在控制台显示检测到的日期
//     //console.log(`新年祝福检测：当前日期是 ${year}年${month}月${day}日`);
    
//     // 检查是否是2026年2月16日
//     if (year === 2026 && month === 2 && day === 16) {
//         console.log('检测到是2026年2月16日，向玩家发送除夕祝福！');
//         // 发送新年祝福
//         event.player.tell(['§e§l除夕快乐！§r', '§6今天是2026年2月16日，获得一整天§a幸运§r§6效果，祝你新的一年全年欧气爆棚，心想事成！§r', '§a愿你在Minecraft的世界里创造更多精彩！§r']);
//         event.player.tell(['§6获得不死图腾，愿你现实生活百毒不侵，健康长寿！§r'])
//         event.player.tell(['（玩家每登录一次，所有玩家都会获得一次哦~）'])
//         event.player.tell(['任务书里还可以领取漂亮的烟花！！'])
    
//     event.server.runCommandSilent(`/effect give @a minecraft:luck 86400 10`);
//     event.server.runCommandSilent(`/give @a minecraft:totem_of_undying 1`);
          
//     }

//     if (year === 2026 && month === 2 && day === 17) {
//         console.log('检测到是2026年2月17日，向玩家发送新年祝福！');
//         // 发送新年祝福
//         event.player.tell(['§e§l新年快乐！§r', '§6今天是2026年2月17日，再获得一整天§a幸运§r§6效果，祝你新的一年全年欧气爆棚，心想事成！§r', '§a愿你在Minecraft的世界里创造更多精彩！§r']);
//         event.player.tell(['§c星河流转，圣火初燃。当丙午年的第一缕阳光照进你的世界，愿那片你亲手用魔法与齿轮搭建的大陆，迎来最璀璨的纪元。§r'])
//         event.player.tell(['§6新的一年，愿你的机器如星轨般精密运转，愿你的故事如史诗般波澜壮阔。在这个马年，让我们骑乘天马，穿梭于星际之间，将平凡的方块，堆砌成不朽的传奇。§r'])
//         event.player.tell(['§b泼天财富降临！！获得超多珍惜矿物，祝你新的一年发大财、转大运！§r'])
//         event.player.tell(['（玩家每登录一次，所有玩家都会获得一次哦~）'])
    
//     event.server.runCommandSilent(`/give @a minecraft:emerald 64`);
//     event.server.runCommandSilent(`/give @a minecraft:diamond 64`);
//     event.server.runCommandSilent(`/give @a minecraft:gold_ingot 64`);
//     event.server.runCommandSilent(`/give @a minecraft:netherite_scrap 64`);
//     event.server.runCommandSilent(`/give @a minecraft:iron_ingot 64`);
//     event.server.runCommandSilent(`/effect give @a minecraft:luck 86400 10`);
          
//     }
// });
