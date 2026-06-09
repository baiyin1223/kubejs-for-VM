// // 检测系统时间，2026年2月16日23:59:50开始10秒倒计时

// PlayerEvents.loggedIn(event => {
//     const player = event.player;
    
//     // 初始化玩家数据
//     if (!player.persistentData.countdownStarted) {
//         player.persistentData.countdownStarted = false;
//         player.persistentData.countdownValue = 0;
//         player.persistentData.lastCheckTime = 0;
//     }
// });

// ServerEvents.tick(event => {
//     // 每20 ticks（1秒）检查一次
//     if (event.server.tickCount % 20 !== 0) return;
    
//     // 获取当前系统时间
//     const now = new Date();
//     const year = now.getFullYear();
//     const month = now.getMonth() + 1; // 月份从0开始，所以需要+1
//     const day = now.getDate();
//     const hours = now.getHours();
//     const minutes = now.getMinutes();
//     const seconds = now.getSeconds();
    

//     // if (seconds === 0) {
//     //     console.log(`新年倒计时检测：当前时间 ${year}年${month}月${day}日 ${hours}:${minutes}:${seconds}`);
//     // }
    
//     // 检查是否是2026年2月16日23:59:50
//     if (year === 2026 && month === 2 && day === 16 && hours === 23 && minutes === 58 && seconds === 50) {
//         console.log('开始新年倒计时！');
        
//         // 为所有在线玩家开始倒计时
//         event.server.players.forEach(player => {
//             if (!player.persistentData.countdownStarted) {
//                 player.persistentData.countdownStarted = true;
//                 player.persistentData.countdownValue = 10;
//                 player.persistentData.lastCheckTime = event.server.tickCount;
//             }
//         });
//     }
    
//     // 处理倒计时
//     event.server.players.forEach(player => {
//         if (player.persistentData.countdownStarted && player.persistentData.countdownValue > 0) {
//             // 检查是否已经过了一秒
//             if (event.server.tickCount - player.persistentData.lastCheckTime >= 20) {
//                 // 发送倒计时消息
//                 player.tell(`§e§l${player.persistentData.countdownValue}§r`);
                
//                 // 播放音符盒音效
//                 playNoteSound(player, player.persistentData.countdownValue);
                
//                 // 更新倒计时值和时间
//                 player.persistentData.countdownValue--;
//                 player.persistentData.lastCheckTime = event.server.tickCount;
                
//                 // 如果倒计时结束，发送新年祝福
//                 if (player.persistentData.countdownValue === 0) {
//                     player.persistentData.countdownStarted = false;
//                     sendNewYearGreetings(player);
//                 }
//             }
//         }
//     });
// });            
// // 播放音符盒音效
// function playNoteSound(player, number) {
//     // 根据倒计时数字播放不同的音符
//     const notes = [
//         'minecraft:block.note_block.harp',     // 10
//         'minecraft:block.note_block.bass',     // 9
//         'minecraft:block.note_block.snare',    // 8
//         'minecraft:block.note_block.hat',      // 7
//         'minecraft:block.note_block.basedrum', // 6
//         'minecraft:block.note_block.bell',     // 5
//         'minecraft:block.note_block.flute',    // 4
//         'minecraft:block.note_block.chime',    // 3
//         'minecraft:block.note_block.chime',   // 2
//         'minecraft:entity.firework_rocket.twinkle' //1
//     ]
//     const noteIndex = 10 - number;
//     const sound = notes[noteIndex];
    
//     // 在玩家位置播放音效
//     player.level.playSound(null, player.x, player.y, player.z, sound, 'players', 1.0, 1.0);
// }

// // 发送新年祝福
// function sendNewYearGreetings(player) {
//     console.log('发送新年祝福！');
    
//     // 发送多条祝福消息、放烟花
//     player.tell(['§e§l新年快乐！§r', '§6现在是丙午马年年了！祝你在新的一年里游戏愉快！§r', '§a愿你在Minecraft的世界里创造更多精彩！§r']);
//     player.tell(['§c倒计时归零，新纪元加载完成。以方块为砖，筑万里长城；以机械为律，谱马年史诗。祝所有造梦者：灵感如星火，世界长盛不衰！丙午大吉，万物生辉！✨§r'])
    

//     // 添加庆祝效果
//     player.potionEffects.add('minecraft:speed', 600, 1, false, false); // 给予速度效果
//     player.potionEffects.add('minecraft:jump_boost', 600, 1, false, false); // 给予跳跃提升效果
    
//     // 设置烟花效果数据
//     player.persistentData.fireworkCount = 0;
//     player.persistentData.nextFireworkTime = player.server.tickCount;
//     player.persistentData.celebrationSoundPlayed = false;
// }

// // 服务器启动时的调试信息
// // ServerEvents.loaded(event => {
// //     console.log('新年倒计时脚本已加载');
// //     console.log('将在2026年2月16日23:59:50开始10秒倒计时');
// // });