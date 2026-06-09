// 加载 DamageTypes 类
var $DamageTypes = Java.loadClass('net.minecraft.world.damagesource.DamageTypes');

/**
 * 获取玩家阵营
 * 通过检查玩家NBT数据中的阵营信息
 * @param {Internal.Player} player - 玩家实体
 * @returns {string} - 返回阵营字母：'v'=吸血鬼, 'h'=猎人, 'w'=狼人, 'n'=人类
 */
function getPlayerVampirism(player) {
    var nbt, attachments, factionHandler, faction;
    if (!player) {
        return 'n';
    }
    nbt = player.nbt;
    if (!nbt) {
        return 'n';
    }
    attachments = nbt.get('neoforge:attachments');
    if (!attachments) {
        return 'n';
    }
    factionHandler = attachments.get('vampirism:faction_player_handler');
    if (!factionHandler) {
        return 'n';
    }
    faction = factionHandler.getString('faction');
    if (faction === 'vampirism:vampire') {
        return 'v';
    } else if (faction === 'vampirism:hunter') {
        return 'h';
    } else if (faction === 'werewolves:werewolf') {
        return 'w';
    } else {
        return 'n';
    }
}

/**
 * 检查玩家NBT数据中的等级信息获取血族传说等级
 * @param {Internal.Player} player - 玩家实体
 * @returns {number} - 返回等级，如果无法获取则返回0
 */
function getPlayervampirismLevel(player) {
    var nbt, attachments, factionHandler, Level;
    if (!player) {
        return 0;
    }
    nbt = player.nbt;
    if (!nbt) {
        return 0;
    }
    attachments = nbt.get('neoforge:attachments');
    if (!attachments) {
        return 0;
    }
    factionHandler = attachments.get('vampirism:faction_player_handler');
    if (!factionHandler) {
        return 0;
    }
    Level = factionHandler.getInt('level');
    return Level;
}


/**
 * 检查玩家NBT数据中的血族传说领主等级信息
 * @param {Internal.Player} player - 玩家实体
 * @returns {number} - 返回领主等级，如果无法获取则返回0
 */
function getPlayerLordLevel(player) {
    var nbt, attachments, factionHandler, lordLevel;
    if (!player) {
        return 0;
    }
    nbt = player.nbt;
    if (!nbt) {
        return 0;
    }
    attachments = nbt.get('neoforge:attachments');
    if (!attachments) {
        return 0;
    }
    factionHandler = attachments.get('vampirism:faction_player_handler');
    if (!factionHandler) {
        return 0;
    }
    lordLevel = factionHandler.getInt('lord_level');
    return lordLevel;
}


// 发送额外等级到客户端
function sendExtraLevelToClient(player) {
    const extraLevel = player.getPersistentData().getInt('extra_level');
    // 使用 network.sendToClient 发送数据到客户端
    player.sendData('kubejs:sync_extra_level', { level: extraLevel });
}

// 玩家登录时同步额外等级
PlayerEvents.loggedIn(event => {
    const player = event.player
    sendExtraLevelToClient(event.player);
    if (!player.getPersistentData().getInt('extra_level')) {
        player.getPersistentData().putInt('extra_level', 0)
    }
    if (!player.getPersistentData().getInt('persistent_extra_level')) {
        player.getPersistentData().putInt('persistent_extra_level', 0)
    }
});

// 玩家重生时重新同步额外等级
PlayerEvents.respawned(event => {
    sendExtraLevelToClient(event.player);
});

// 玩家切换维度时重新同步额外等级
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.player.PlayerEvent$PlayerChangedDimensionEvent', event => {
    sendExtraLevelToClient(event.getEntity());
});

// ==================== 命令系统 ====================

ServerEvents.commandRegistry(event => {
    const commands = event.commands;

    // 创建设置额外等级的辅助函数
    function setExtraLevel(source, level) {
        const player = source.getPlayer();
        if (!player) {
            player.tell('§c错误: 此命令只能由玩家执行！');
            return 0;
        }

        //存储额外等级
        player.getPersistentData().putInt('extra_level', level);

        // 发送数据到客户端
        sendExtraLevelToClient(player);

        // 播放晋升完成音效
        player.playNotifySound('ui.toast.challenge_complete', 'master', 1.0, 1.0);

        // 根据不同等级发送不同的晋升消息
        let levelTitle = "";
        if (level === 1) {
            levelTitle = "§5Ⅰ绯夜王冠";
        } else if (level === 2) {
            levelTitle = "§5Ⅱ幽月血冕";
        } else if (level === 3) {
            levelTitle = "§5Ⅲ寂夜猩红";
        } else if (level === 4) {
            levelTitle = "§5Ⅳ夜烬王座";
        } else if (level === 5) {
            levelTitle = "§5Ⅴ§k§4一§r§5寂夜万暗之主§r§k§4一§r§r§5Ⅴ";
        }

        // 给玩家发送成功消息
        if (level > 0) {
            const mainTitle = "§d✓ 加冕晋升，执掌新序！";
            const subTitle = "§c擢升" + levelTitle;
            // 使用title命令显示主标题
            source.server.runCommandSilent(`/title ${player.username} title {"text":"${mainTitle}"}`);
            // 使用subtitle命令显示副标题
            source.server.runCommandSilent(`/title ${player.username} subtitle {"text":"${subTitle}"}`);
        } else {
            // 使用title命令显示重置消息
            source.server.runCommandSilent(`/title ${player.username} title {"text":"§d✓ 等级已重置"}`);
        }

        return 1;

    }

    // 专门处理 extralevel0 的函数
    function resetExtraLevel(source) {
        const player = source.getPlayer();
        if (!player) {
            player.tell('§c错误: 此命令只能由玩家执行！');
            return 0;
        }

        // 重置额外等级
        player.getPersistentData().putInt('extra_level', 0);
        // 清除永久记忆
        player.getPersistentData().putInt('persistent_extra_level', 0);

        // 发送数据到客户端
        sendExtraLevelToClient(player);

        // 使用title命令显示重置消息
        source.server.runCommandSilent(`/title ${player.username} title {"text":"§d✓ 等级已重置并清除记忆"}`);

        return 1;
    }

    // 注册等级 0-5 的命令
    event.register(
        commands.literal('extralevel0')
            .executes(ctx => resetExtraLevel(ctx.source))
    );

    event.register(
        commands.literal('extralevel1')
            .executes(ctx => setExtraLevel(ctx.source, 1))
    );

    event.register(
        commands.literal('extralevel2')
            .executes(ctx => setExtraLevel(ctx.source, 2))
    );

    event.register(
        commands.literal('extralevel3')
            .executes(ctx => setExtraLevel(ctx.source, 3))
    );

    event.register(
        commands.literal('extralevel4')
            .executes(ctx => setExtraLevel(ctx.source, 4))
    );

    event.register(
        commands.literal('extralevel5')
            .executes(ctx => setExtraLevel(ctx.source, 5))
    );

    // 获取额外等级命令
    event.register(
        commands.literal('getextralevel')
            .executes(ctx => {
                const source = ctx.source;
                const player = source.getPlayer();
                if (!player) {
                    source.tell('§c错误: 此命令只能由玩家执行！');
                    return 0;
                }

                const playerName = player.getName().getString();

                // 使用 player.getPersistentData().getInt() 读取额外等级
                const extraLevel = player.getPersistentData().getInt('extra_level');

                player.tell(`§6=== ${playerName} 的额外君主等级 ===`);
                player.tell(`§d额外等级: §b${extraLevel}`);

                return 1;
            })
    );

    // 吸血鬼生成抑制命令
    var sourceOn, serverOn, sourceOff, serverOff, sourceStatus, serverStatus, suppressed, adminForced;
    event.register(
        commands.literal('vampiresuppress')
            .requires(src => src.hasPermission(2))  // 需要OP权限
            .then(commands.literal('on')
                .executes(ctx => {
                    try {
                        sourceOn = ctx.source;
                        serverOn = sourceOn.server;
                        serverOn.getPersistentData().putBoolean('vampire_spawn_admin_forced', false);
                        sourceOn.sendSuccess(Component.literal('§a吸血鬼生成控制已交由玩家'), false);
                        sourceOn.sendSuccess(Component.literal('§7玩家现在可以通过GUI自行控制吸血鬼生成'), false);
                        console.log('[vampiresuppress] 管理员允许玩家控制吸血鬼生成');
                        return 1;
                    } catch (err) {
                        console.error('[vampiresuppress] on命令执行错误: ' + err);
                        console.error('[vampiresuppress] 错误堆栈: ' + err.stack);
                        return 0;
                    }
                })
            )
            .then(commands.literal('off')
                .executes(ctx => {
                    try {
                        sourceOff = ctx.source;
                        serverOff = sourceOff.server;
                        serverOff.getPersistentData().putBoolean('vampire_spawn_suppressed', false);
                        serverOff.getPersistentData().putBoolean('vampire_spawn_admin_forced', true);
                        sourceOff.sendSuccess(Component.literal('§c吸血鬼生成已强制启用'), false);
                        sourceOff.sendSuccess(Component.literal('§7玩家无法通过GUI禁用吸血鬼生成'), false);
                        console.log('[vampiresuppress] 管理员强制启用吸血鬼生成');
                        return 1;
                    } catch (err) {
                        console.error('[vampiresuppress] off命令执行错误: ' + err);
                        console.error('[vampiresuppress] 错误堆栈: ' + err.stack);
                        return 0;
                    }
                })
            )
            .then(commands.literal('status')
                .executes(ctx => {
                    try {
                        sourceStatus = ctx.source;
                        serverStatus = sourceStatus.server;
                        suppressed = serverStatus.getPersistentData().getBoolean('vampire_spawn_suppressed');
                        adminForced = serverStatus.getPersistentData().getBoolean('vampire_spawn_admin_forced');
                        if (adminForced) {
                            sourceStatus.sendSuccess(Component.literal('§c吸血鬼生成状态: 强制启用'), false);
                            sourceStatus.sendSuccess(Component.literal('§7玩家无法通过GUI控制'), false);
                        } else {
                            sourceStatus.sendSuccess(Component.literal('§a吸血鬼生成状态: 玩家可控'), false);
                            sourceStatus.sendSuccess(Component.literal(suppressed ? '§7当前玩家设置: 抑制启用' : '§7当前玩家设置: 抑制禁用'), false);
                        }
                        return 1;
                    } catch (err) {
                        console.error('[vampiresuppress] status命令执行错误: ' + err);
                        console.error('[vampiresuppress] 错误堆栈: ' + err.stack);
                        return 0;
                    }
                })
            )
    );

});

//=================核心功能==================

// ==================== 敌对生物列表（用于主动技能） ====================
const HOSTILE_MOB_LIST = [
    'minecraft:zombie',
    'minecraft:skeleton',
    'minecraft:spider',
    'minecraft:cave_spider',
    'minecraft:enderman',
    'minecraft:endermite',
    'minecraft:witch',
    'minecraft:pillager',
    'minecraft:vindicator',
    'minecraft:ravager',
    'minecraft:evoker',
    'minecraft:vex',
    'minecraft:illusioner',
    'minecraft:drowned',
    'minecraft:husk',
    'minecraft:stray',
    'minecraft:wither_skeleton',
    'minecraft:blaze',
    'minecraft:ghast',
    'minecraft:magma_cube',
    'minecraft:slime',
    'minecraft:phantom',
    'minecraft:creeper',
    'minecraft:shulker',
    'minecraft:guardian',
    'minecraft:elder_guardian',
    'minecraft:hoglin',
    'minecraft:piglin',
    'minecraft:piglin_brute',
    'minecraft:zoglin',
    'minecraft:warden',
    'vampirism:vampire',
    'vampirism:vampire_baron',
    'vampirism:advanced_vampire',
    'vampirism:vampire_hunter',
    'vampirism:hunter_imob',
    'vampirism:advanced_hunter',
    'vampirism:advanced_hunter_imob',
    'werewolves:werewolf',
    'werewolves:human_werewolf',
    'touhou_little_maid:fairy',
    'guardvillagers:illusioner',
    'takesapillage:archer',
    'takesapillage:skirmisher',
    'takesapillage:legioner',
    'rottencreatures:burned',
    'rottencreatures:frostbitten',
    'rottencreatures:swampy',
    'rottencreatures:undead_miner',
    'rottencreatures:mummy',
    'rottencreatures:glacial_hunter',
    'rottencreatures:dead_beard',
    'rottencreatures:immortal',
    'rottencreatures:zap',
    'rottencreatures:skeleton_lackey',
    'rottencreatures:zombie_lackey',
    'rottencreatures:scarab',
    'rottencreatures:hunter_wolf',
    'alexsmobs:centipede',
    'alexsmobs:mimicube',
    'alexsmobs:enderiophage',
    'alexsmobs:farseer',
    'alexsmobs:underminer',
    'alexsmobs:murmur'
];

// ==================== 额外等级技能配置 ====================
// 技能对应的FTB任务ID（可重复任务）
const SKILL_CONFIG = {
    cooldown: 3,  // 冷却时间（秒）
    skills: [
        {
            id: 1,
            name: '上升',
            questId: '392E06DF46DDFA11',
            desc: '向上移动20格，但不能穿过墙壁',
            icon: 'minecraft:phantom_membrane'
        },
        {
            id: 2,
            name: '上移一层',
            questId: '435B44BD8FE1897C',
            desc: '穿过上方顶面，传送到上一层',
            icon: 'minecraft:ladder'
        },
        {
            id: 3,
            name: '下移一层',
            questId: '6D1A36169D9F0CB3',
            desc: '穿过下方地面，传送到下一层',
            icon: 'minecraft:scaffolding'
        },
        {
            id: 4,
            name: '穿墙',
            questId: '6374D15331A72A87',
            desc: '朝看向方向穿过一堵墙',
            icon: 'minecraft:ender_pearl'
        },
        {
            id: 5,
            name: '乾越',
            questId: '18C61BC73DB80DCB',
            desc: '传送至所指方块上方',
            icon: 'minecraft:ender_eye'
        }
    ]
};

// ==================== 主动技能配置 ====================
const ACTIVE_SKILL_CONFIG = {
    skills: [
        {
            id: 1,
            name: '退避',
            desc: '释放威严，让周围10格内的敌对生物逃跑，持续20秒',
            icon: 'minecraft:ghast_tear',
            cooldown: 30,          // 冷却时间（秒）
            duration: 20,          // 持续时间（秒）
            range: 10,             // 作用范围
            requiredLevel: 2       // 需要等级>=2
        },
        {
            id: 2,
            name: '斩杀',
            desc: '直接斩杀周围8格内的敌对生物',
            icon: 'rainbowcompound:obsidianite_sword',
            cooldown: 15,         // 冷却时间（秒）
            range: 8,              // 作用范围
            requiredLevel: 5       // 需要等级=5
        },
        {
            id: 3,
            name: '鲜血汇聚',
            desc: '从周围30格内的生物吸取血液，转换为血瓶',
            icon: 'vampirism:blood_bottle',
            cooldown: 30,          // 冷却时间（秒）
            range: 30,             // 作用范围
            requiredLevel: 3       // 需要等级>=3
        }
    ]
};

// 打开技能选择GUI
function openSkillSelectGUI(player) {
    var boundSkillId = player.getPersistentData().getInt('bound_skill');

    player.openChestGUI(Text.of('§5技能绑定'), 1, function (gui) {
        var i, skill, isBound, displayName, lore, x;
        for (i = 0; i < SKILL_CONFIG.skills.length; i++) {
            skill = SKILL_CONFIG.skills[i];
            isBound = skill.id === boundSkillId;
            displayName = isBound ? '§a► ' + skill.name : '§7' + skill.name;
            lore = [
                '§7' + skill.desc,
                '',
                isBound ? '§a当前已绑定' : '§e点击绑定此技能',
                '§7冷却: ' + SKILL_CONFIG.cooldown + '秒'
            ];

            x = i; // x坐标（0-4）

            // 使用button方法创建可点击按钮
            (function (currentSkill, currentX, currentDisplayName, currentGui) {
                currentGui.button(currentX, 0, Item.of(currentSkill.icon).withLore(lore), Text.of(currentDisplayName), function (event) {
                    // 点击时绑定技能
                    player.getPersistentData().putInt('bound_skill', currentSkill.id);
                    player.tell('§a已绑定技能：' + currentSkill.name);
                    player.playNotifySound('entity.experience_orb.pickup', 'master', 1.0, 1.0);
                    // 关闭菜单
                    player.closeMenu();
                });
            })(skill, x, displayName, gui);
        }
    });
}

// ==================== 主动技能GUI ====================
// 打开主动技能选择GUI
function openActiveSkillSelectGUI(player) {
    var boundActiveSkillId = player.getPersistentData().getInt('bound_active_skill');
    var extraLevel = player.getPersistentData().getInt('extra_level');
    var server = player.server;
    var pos1X, pos1Y, pos1Z, pos2X, pos2Y, pos2Z, hasPos1, hasPos2, volume, requiredHearts, hasHearts, heartCount, playerInv, slot, stack, count, pos1Data, pos2Data;

    // 读取已记录的坐标
    pos1Data = player.getPersistentData().get('ritual_pos1');
    pos2Data = player.getPersistentData().get('ritual_pos2');
    hasPos1 = pos1Data !== null && pos1Data !== undefined;
    hasPos2 = pos2Data !== null && pos2Data !== undefined;

    // 获取服务器级别的吸血鬼生成抑制状态
    var vampireSpawnSuppressed = server.getPersistentData().getBoolean('vampire_spawn_suppressed');
    var vampireSpawnAdminForced = server.getPersistentData().getBoolean('vampire_spawn_admin_forced');

    player.openChestGUI(Text.of('§c主动技能绑定'), 1, function (gui) {
        var i, skill, isBound, displayName, lore, x, canUse, levelText;
        for (i = 0; i < ACTIVE_SKILL_CONFIG.skills.length; i++) {
            skill = ACTIVE_SKILL_CONFIG.skills[i];
            isBound = skill.id === boundActiveSkillId;

            // 检查等级要求
            if (skill.id === 2) {
                // 斩杀需要等级=5
                canUse = extraLevel === 5;
                levelText = '§7需要等级 = 5';
            } else {
                // 其他技能需要等级>=requiredLevel
                canUse = extraLevel >= skill.requiredLevel;
                levelText = '§7需要等级 >= ' + skill.requiredLevel;
            }

            displayName = isBound ? '§a► ' + skill.name : (canUse ? '§e' + skill.name : '§8' + skill.name);
            lore = [
                '§7' + skill.desc,
                '',
                levelText,
                '§7冷却: ' + skill.cooldown + '秒',
                '',
                isBound ? '§a当前已绑定' : (canUse ? '§e点击绑定此技能' : '§c等级不足'),
                '§7按键触发后施放'
            ];

            x = i; // x坐标

            (function (currentSkill, currentX, currentDisplayName, currentGui, currentCanUse) {
                currentGui.button(currentX, 0, Item.of(currentSkill.icon).withLore(lore), Text.of(currentDisplayName), function (event) {
                    if (!currentCanUse) {
                        player.tell('§c等级不足，无法绑定此技能！');
                        player.playNotifySound('entity.villager.no', 'master', 1.0, 1.0);
                        return;
                    }
                    player.getPersistentData().putInt('bound_active_skill', currentSkill.id);
                    player.tell('§a已绑定主动技能：' + currentSkill.name);
                    player.playNotifySound('entity.experience_orb.pickup', 'master', 1.0, 1.0);
                    player.closeMenu();
                });
            })(skill, x, displayName, gui, canUse);
        }

        // 只有extraLevel=5时才显示仪式坐标按钮
        if (extraLevel === 5) {
            // 第5个按钮：记录第一个坐标
            (function (currentGui) {
                var btn5Lore, btn5Name;
                btn5Name = hasPos1 ? '§a记录坐标1 [已记录]' : '§e记录坐标1';
                btn5Lore = [
                    '§7点击记录当前坐标为位置1',
                    hasPos1 ? '§a当前已记录坐标1' : '§7尚未记录坐标1',
                    '',
                    '§e点击更新坐标'
                ];
                currentGui.button(4, 0, Item.of('minecraft:bamboo_button').withLore(btn5Lore), Text.of(btn5Name), function (event) {
                    pos1X = player.x;
                    pos1Y = player.y;
                    pos1Z = player.z;
                    player.getPersistentData().put('ritual_pos1', { x: pos1X, y: pos1Y, z: pos1Z });
                    player.tell('§a已记录坐标1: [' + Math.floor(pos1X) + ', ' + Math.floor(pos1Y) + ', ' + Math.floor(pos1Z) + ']');
                    player.playNotifySound('entity.experience_orb.pickup', 'master', 1.0, 1.0);
                    // 完成FTB任务
                    player.runCommandSilent('ftbquests change_progress ' + player.name.string + ' complete 1BF527C6AEC9A5ED');
                    player.closeMenu();
                });
            })(gui);

            // 第6个按钮：记录第二个坐标
            (function (currentGui) {
                var btn6Lore, btn6Name;
                btn6Name = hasPos2 ? '§a记录坐标2 [已记录]' : '§e记录坐标2';
                btn6Lore = [
                    '§7点击记录当前坐标为位置2',
                    hasPos2 ? '§a当前已记录坐标2' : '§7尚未记录坐标2',
                    '',
                    '§e点击更新坐标'
                ];
                currentGui.button(5, 0, Item.of('minecraft:crimson_button').withLore(btn6Lore), Text.of(btn6Name), function (event) {
                    pos2X = player.x;
                    pos2Y = player.y;
                    pos2Z = player.z;
                    player.getPersistentData().put('ritual_pos2', { x: pos2X, y: pos2Y, z: pos2Z });
                    player.tell('§a已记录坐标2: [' + Math.floor(pos2X) + ', ' + Math.floor(pos2Y) + ', ' + Math.floor(pos2Z) + ']');
                    player.playNotifySound('entity.experience_orb.pickup', 'master', 1.0, 1.0);
                    // 完成FTB任务
                    player.runCommandSilent('ftbquests change_progress ' + player.name.string + ' complete 603CFF309938BCAF');
                    player.closeMenu();
                });
            })(gui);

            // 第7个按钮：计算体积并消耗史诗血液水晶
            (function (currentGui) {
                var btn7Lore, btn7Name, canComplete;
                canComplete = hasPos1 && hasPos2;
                btn7Name = canComplete ? '§c§l完成仪式' : '§8§l完成仪式 [未就绪]';
                btn7Lore = [
                    '§7需要两个坐标都已记录',
                    '§7计算两坐标间体积',
                    '§7每200格消耗一个史诗血液水晶，超过64个则只消耗64个',
                    '',
                    hasPos1 ? '§a坐标1: 已记录' : '§c坐标1: 未记录',
                    hasPos2 ? '§a坐标2: 已记录' : '§c坐标2: 未记录',
                    '',
                    canComplete ? '§e点击完成仪式' : '§c请先记录两个坐标'
                ];
                currentGui.button(6, 0, Item.of('vampirism:cursed_spruce_sapling').withLore(btn7Lore), Text.of(btn7Name), function (event) {
                    if (!canComplete) {
                        player.tell('§c请先记录两个坐标！');
                        player.playNotifySound('entity.villager.no', 'master', 1.0, 1.0);
                        return;
                    }

                    // 获取坐标数据
                    pos1Data = player.getPersistentData().get('ritual_pos1');
                    pos2Data = player.getPersistentData().get('ritual_pos2');

                    // 计算体积
                    volume = (Math.abs(pos2Data.x - pos1Data.x) + 1) *
                        (Math.abs(pos2Data.y - pos1Data.y) + 1) *
                        (Math.abs(pos2Data.z - pos1Data.z) + 1);
                    // 体积除以200获得需要消耗的苹果数量，不足1个则消耗1个，超过64个则只消耗64个
                    requiredHearts = Math.ceil(volume / 200);
                    if (requiredHearts < 1) {
                        requiredHearts = 1;
                    } else if (requiredHearts > 64) {
                        requiredHearts = 64;
                    }

                    // 先关闭GUI，然后在下一tick检测和消耗物品
                    player.closeMenu();

                    // 延迟到下一tick执行检测和消耗
                    player.server.schedule(30, function () {
                        // 获取副手物品
                        var offhandStack = player.offHandItem;
                        var crystalCount = 0;

                        // 检查副手是否有史诗血液水晶
                        if (offhandStack && !offhandStack.isEmpty() && offhandStack.id.toString() === 'baiyin:epic_blood_crystal') {
                            crystalCount = offhandStack.count;
                        }

                        if (crystalCount < requiredHearts) {
                            player.tell('§c副手史诗血液水晶不足！需要 ' + requiredHearts + ' 个，当前只有 ' + crystalCount + ' 个');
                            player.playNotifySound('entity.villager.no', 'master', 1.0, 1.0);
                            return;
                        }

                        // 消耗副手的史诗血液水晶
                        offhandStack.shrink(requiredHearts);

                        // 完成FTB任务
                        player.runCommandSilent('ftbquests change_progress ' + player.name.string + ' complete 7E84B6FF039A51EC');
                        player.runCommandSilent('ftbquests change_progress ' + player.name.string + ' complete 6E13C898550BD28B');

                        // 清除记录的坐标
                        player.getPersistentData().remove('ritual_pos1');
                        player.getPersistentData().remove('ritual_pos2');

                        player.tell('§a仪式完成！消耗了 ' + requiredHearts + ' 个史诗血液水晶');
                        player.playNotifySound('ui.toast.challenge_complete', 'master', 1.0, 1.0);
                    });
                });
            })(gui);
        }

        // 在最右侧（第8格）添加吸血鬼生成抑制开关
        if (extraLevel >= 3) {
            var switchLore, switchName, switchIcon, canToggle;
            if (vampireSpawnAdminForced) {
                // 管理员强制启用生成，玩家无法操作
                switchIcon = 'minecraft:barrier';
                switchName = '§c§l吸血鬼生成 §4[管理员锁定]';
                switchLore = [
                    '§7管理员已强制启用吸血鬼生成',
                    '§7你无法通过此菜单禁用生成',
                    '',
                    '§4§l此功能已被管理员锁定'
                ];
                canToggle = false;
            } else if (vampireSpawnSuppressed) {
                switchIcon = 'minecraft:lime_wool';
                switchName = '§a§l吸血鬼生成抑制 §a[已启用]';
                switchLore = [
                    '§7在非吸血鬼森林群系中',
                    '§7禁止吸血鬼和高级吸血鬼生成',
                    '',
                    '§e点击关闭'
                ];
                canToggle = true;
            } else {
                switchIcon = 'minecraft:red_wool';
                switchName = '§c§l吸血鬼生成抑制 §c[已禁用]';
                switchLore = [
                    '§7在非吸血鬼森林群系中',
                    '§7禁止吸血鬼和高级吸血鬼生成',
                    '',
                    '§e点击开启'
                ];
                canToggle = true;
            }

            gui.button(8, 0, Item.of(switchIcon).withLore(switchLore), Text.of(switchName), function (event) {
                // 如果管理员强制锁定，禁止玩家操作
                if (!canToggle) {
                    player.tell('§c此功能已被管理员锁定，你无法更改设置');
                    player.playNotifySound('entity.villager.no', 'master', 1.0, 1.0);
                    return;
                }
                // 切换状态
                var newState = !vampireSpawnSuppressed;
                server.getPersistentData().putBoolean('vampire_spawn_suppressed', newState);
                player.tell(newState ? '§a吸血鬼生成抑制已启用' : '§c吸血鬼生成抑制已禁用');
                player.playNotifySound('entity.experience_orb.pickup', 'master', 1.0, 1.0);
                player.closeMenu();
            });
        }
    });
}

// ==================== 主动技能实现函数 ====================

// 技能：退避 - 让周围敌对生物逃跑
function activateSkillFlee(player, server) {
    var skill = ACTIVE_SKILL_CONFIG.skills.find(function (s) { return s.id === 1; });
    var range = skill.range;
    var duration = skill.duration;

    // 获取范围内的敌对生物
    var entities = player.level.getEntitiesWithin(player.boundingBox.inflate(range));
    var fleeCount = 0;

    entities.forEach(function (entity) {
        if (entity.living && !entity.player && HOSTILE_MOB_LIST.includes(entity.type)) {
            // 计算逃跑方向
            var dx = entity.x - player.x;
            var dz = entity.z - player.z;
            var length = Math.sqrt(dx * dx + dz * dz);

            if (length > 0) {
                // 标记实体为逃跑状态（使用系统时间）
                entity.getPersistentData().putBoolean('fleeing_from_player', true);
                entity.getPersistentData().putLong('flee_end_time', Date.now() + duration * 1000);
                entity.getPersistentData().putUUID('flee_target_player', player.uuid);

                // 清除攻击目标
                entity.setTarget(null);

                // 立即让生物开始逃跑
                var fleeDistance = 15;
                var targetX = entity.x + (dx / length) * fleeDistance;
                var targetZ = entity.z + (dz / length) * fleeDistance;
                entity.getNavigation().moveTo(targetX, entity.y, targetZ, 1.5);
                fleeCount++;
            }
        }
    });

    // 播放音效
    player.playNotifySound('entity.ender_dragon.growl', 'master', 1.0, 0.5);
    player.tell('§c无上威能释放！§7周围 ' + fleeCount + ' 个生物正在逃跑...');

    return fleeCount > 0;
}

// 获取伤害源辅助函数
function getDamageSource(damageType, player) {
    return player.damageSources().source(damageType, player);
}

// 技能：斩杀 - 直接斩杀周围敌对生物
function activateSkillSlay(player, server) {
    var skill = ACTIVE_SKILL_CONFIG.skills.find(function (s) { return s.id === 2; });
    var range = skill.range;

    // 获取范围内的敌对生物
    var entities = player.level.getEntitiesWithin(player.boundingBox.inflate(range));
    var slayCount = 0;
    entities.forEach(function (entity) {
        if (entity.living && !entity.player && HOSTILE_MOB_LIST.includes(entity.type)) {
            // 视为被玩家杀死 - 使用GENERIC_KILL绕过物理免疫
            entity.attack(getDamageSource($DamageTypes.GENERIC_KILL, player), 9999999);
            slayCount++;
        }
    });

    // 播放音效
    player.playNotifySound('entity.wither.spawn', 'master', 0.3, 1.0);
    player.tell('§c终焉斩杀！§7 ' + slayCount + ' 个生物死于你的斩杀之下！');

    return slayCount > 0;
}

// 技能：鲜血汇聚 - 从周围生物吸取血液
function activateSkillBloodGather(player, server) {
    var skill = ACTIVE_SKILL_CONFIG.skills.find(function (s) { return s.id === 3; });
    var range = skill.range;

    // 获取范围内的所有生物
    var entities = player.level.getEntitiesWithin(player.boundingBox.inflate(range));
    var totalBloodExtracted = 0;
    // 用于存储可以吸取血液的实体信息（UUID和可吸取量）
    var extractableEntities = [];
    // 声明所有变量（在try块外部）
    var maxBlood, bloodLevel, extracted, VampirismAPI, ext;

    VampirismAPI = Java.loadClass('de.teamlapen.vampirism.api.VampirismAPI');
    entities.forEach(function (entity) {
        if (entity.living && !entity.player) {
            try {
                ext = VampirismAPI.extendedCreatureVampirism(entity);
                maxBlood = ext.getMaxBlood();
                bloodLevel = ext.getBlood();

                if (maxBlood > 0 && bloodLevel > 1) {
                    extracted = bloodLevel - 1;
                    totalBloodExtracted += extracted;
                    extractableEntities.push({ entity: entity, extracted: extracted });
                }
            } catch (err) {
                // 非 Vampirism 生物会抛异常，静默跳过
            }
        }
    });

    // 计算可获得的血瓶数量（除以9取整）
    var bloodBottleCount = Math.floor(totalBloodExtracted / 9);

    if (bloodBottleCount <= 0) {
        player.tell('§c周围没有可吸取血液的生物或生物总体血液数量不足！需要至少合计9点血液才能吸取');
        return false;
    }

    // 检查玩家背包中的玻璃瓶数量
    var glassBottleCount = 0;
    var inventory = player.inventory;
    var i, item;
    for (i = 0; i < inventory.getContainerSize(); i++) {
        item = inventory.getItem(i);
        if (item.id === 'minecraft:glass_bottle') {
            glassBottleCount += item.count;
        }
    }

    if (glassBottleCount < bloodBottleCount) {
        player.tell('§c玻璃瓶不足！需要 ' + bloodBottleCount + ' 个，只有 ' + glassBottleCount + ' 个');
        return false;
    }

    // 玻璃瓶足够，现在执行吸取血液（通过VampirismAPI修改血量）
    for (i = 0; i < extractableEntities.length; i++) {
        try {
            ext = VampirismAPI.extendedCreatureVampirism(extractableEntities[i].entity);
            ext.setBlood(1);
            ext.sync();
        } catch (err) {
            console.log('修改实体血液数据时出错: ' + err.message);
        }
    }

    // 移除玻璃瓶
    var remainingToRemove = bloodBottleCount;
    var removeCount;
    for (i = 0; i < inventory.getContainerSize() && remainingToRemove > 0; i++) {
        item = inventory.getItem(i);
        if (item.id === 'minecraft:glass_bottle') {
            removeCount = Math.min(item.count, remainingToRemove);
            item.shrink(removeCount);
            remainingToRemove -= removeCount;
        }
    }

    // 给予血瓶
    player.give(Item.of('vampirism:blood_bottle[vampirism:bottle_blood={blood:9}]').withCount(bloodBottleCount));

    // 播放音效
    player.playNotifySound('item.honey_bottle.drink', 'master', 1.0, 0.5);
    player.tell('§5鲜血汇聚！§7吸取了 ' + totalBloodExtracted + ' 点血液，获得 ' + bloodBottleCount + ' 个血瓶');
    return true;
}

// 执行主动技能
function executeActiveSkill(player, server, skillId) {
    var skill = ACTIVE_SKILL_CONFIG.skills.find(function (s) { return s.id === skillId; });
    if (!skill) {
        player.tell('§c技能配置错误！');
        return false;
    }

    var extraLevel = player.getPersistentData().getInt('extra_level');

    // 检查等级要求
    if (skill.id === 2) {
        // 斩杀需要等级=5
        if (extraLevel !== 5) {
            player.tell('§c等级不足！斩杀需要等级 = 5');
            return false;
        }
    } else {
        // 其他技能需要等级>=requiredLevel
        if (extraLevel < skill.requiredLevel) {
            player.tell('§c等级不足！需要等级 >= ' + skill.requiredLevel);
            return false;
        }
    }

    // 检查冷却（使用系统时间毫秒，避免服务器重启导致的问题）
    var lastUseKey = 'active_skill_last_use_' + skillId;
    var lastUse = player.getPersistentData().getLong(lastUseKey) || 0;
    var currentTime = Date.now();
    var cooldownMs = skill.cooldown * 1000;

    // 计算剩余冷却时间
    var remainingMs = lastUse + cooldownMs - currentTime;
    if (remainingMs > 0) {
        var remainingSeconds = Math.ceil(remainingMs / 1000);
        player.tell('§c技能冷却中... 剩余 ' + remainingSeconds + ' 秒');
        return false;
    }

    // 执行对应技能
    var success = false;
    if (skillId === 1) {
        success = activateSkillFlee(player, server);
    } else if (skillId === 2) {
        success = activateSkillSlay(player, server);
    } else if (skillId === 3) {
        success = activateSkillBloodGather(player, server);
    }

    // 记录冷却时间（只有成功执行才记录）
    if (success) {
        player.getPersistentData().putLong(lastUseKey, currentTime);
    }

    return success;
}

// ==================== 额外等级常态化药水效果配置 ====================
const EXTRA_LEVEL_EFFECTS_CONFIG = [
    {
        level: 1,
        effects: [
            { id: 'vampirism:sunscreen', duration: 60, amplifier: 5 },      // 防晒 I
            { id: 'minecraft:resistance', duration: 60, amplifier: 1 },     // 抗性 I
            { id: 'minecraft:strength', duration: 60, amplifier: 1 },   // 力量 I
            { id: 'ars_nouveau:mana_regen', duration: 60, amplifier: 0 },   // 魔力再生 I
            { id: 'alexsmobs:lava_vision', duration: 60, amplifier: 0 },    // 熔岩明视 I
            { id: 'minecraft:haste', duration: 60, amplifier: 0 }       // 急迫 I
        ]
    },
    {
        level: 2,
        effects: [
            { id: 'vampirism:sunscreen', duration: 60, amplifier: 5 },      // 防晒 I
            { id: 'minecraft:resistance', duration: 60, amplifier: 0 },     // 抗性 I
            { id: 'minecraft:strength', duration: 60, amplifier: 1 },   // 力量 II
            { id: 'ars_nouveau:mana_regen', duration: 60, amplifier: 0 },   // 魔力再生 I
            { id: 'alexsmobs:lava_vision', duration: 60, amplifier: 0 },    // 熔岩明视 I
            { id: 'minecraft:haste', duration: 60, amplifier: 0 }       // 急迫 I
        ]
    },
    {
        level: 3,
        effects: [
            { id: 'vampirism:sunscreen', duration: 60, amplifier: 5 },      // 防晒 I
            { id: 'minecraft:resistance', duration: 60, amplifier: 1 },     // 抗性 II
            { id: 'minecraft:strength', duration: 60, amplifier: 2 },   // 力量 III
            { id: 'ars_nouveau:mana_regen', duration: 60, amplifier: 1 },   // 魔力再生 II
            { id: 'alexsmobs:lava_vision', duration: 60, amplifier: 0 },    // 熔岩明视 I
            { id: 'minecraft:haste', duration: 60, amplifier: 0 },      // 急迫 I
            { id: 'minecraft:regeneration', duration: 60, amplifier: 0 },   // 生命恢复 I
            { id: 'minecraft:fire_resistance', duration: 60, amplifier: 0 } // 抗火 I
        ]
    },
    {
        level: 4,
        effects: [
            { id: 'vampirism:sunscreen', duration: 60, amplifier: 5 },      // 防晒 I
            { id: 'minecraft:resistance', duration: 60, amplifier: 2 },     // 抗性 III
            { id: 'minecraft:strength', duration: 60, amplifier: 3 },   // 力量 IV
            { id: 'ars_nouveau:mana_regen', duration: 60, amplifier: 1 },   // 魔力再生 II
            { id: 'alexsmobs:lava_vision', duration: 60, amplifier: 0 },    // 熔岩明视 I
            { id: 'minecraft:haste', duration: 60, amplifier: 0 },      // 急迫 I
            { id: 'minecraft:regeneration', duration: 60, amplifier: 1 },   // 生命恢复 II
            { id: 'minecraft:fire_resistance', duration: 60, amplifier: 0 } // 抗火 I
        ]
    },
    {
        level: 5,
        effects: [
            { id: 'vampirism:sunscreen', duration: 60, amplifier: 5 },      // 防晒 I
            { id: 'minecraft:resistance', duration: 60, amplifier: 3 },     // 抗性 IV
            { id: 'minecraft:strength', duration: 60, amplifier: 4 },   // 力量 V
            { id: 'ars_nouveau:mana_regen', duration: 60, amplifier: 1 },   // 魔力再生 II
            { id: 'alexsmobs:lava_vision', duration: 60, amplifier: 0 },    // 熔岩明视 I
            { id: 'minecraft:haste', duration: 60, amplifier: 1 },      // 急迫 II
            { id: 'minecraft:regeneration', duration: 60, amplifier: 2 },   // 生命恢复 III
            { id: 'minecraft:fire_resistance', duration: 60, amplifier: 0 } // 抗火 I
        ]
    }
];

// ==================== 额外等级晋级配置 ====================
// 晋级要求配置
// 完成所有条件后执行FTB任务完成，并写入持久数据不再检测
const LEVEL_UP_CONFIG = [
    {
        level: 1,
        questId: '301CB3F9ACD07DC8',
        requirements: {
            wrenchUse: 300,                    // 扳手使用次数
            killedVampire: 100,                 // 击杀吸血鬼数
            killedHunter: 200,                  // 击杀猎人数
            killedBaron: 1,                // 击杀特使数
            infectionCount: 150,                // 生物感染数
            ritualType: 'void_death_item',     // 仪式类型：携带物品死亡
            ritualData: {
                item: 'vampirism:mother_core', // 需要携带的物品
                dimension: 'minecraft:overworld', // 维度要求
                yMax: -62,                      // Y坐标要求（<=）
                needNight: true                 // 是否需要夜晚
            }
        }
    },
    {
        level: 2,
        questId: '16717B0EA0E45493',
        requirements: {
            wrenchUse: 500,
            killedVampire: 200,
            killedHunter: 300,
            killedBaron: 3,
            infectionCount: 200,
            ritualType: 'kill_entities',       // 仪式类型：击杀特定实体
            ritualData: {
                entities: [                    // 需要击杀的实体列表
                    { id: 'vampirism:vampire_baron', count: 1 },
                    { id: 'werewolves:alpha_werewolf', count: 1 },
                    { id: 'vampirism:task_master_hunter', count: 1 }
                ],
                dimension: 'minecraft:overworld', // 维度要求
                yMax: -60                       // Y坐标要求（<=）
            }
        }
    },
    {
        level: 3,
        questId: '3EB74EA49B24353F',
        requirements: {
            wrenchUse: 700,
            killedVampire: 300,
            killedHunter: 400,
            killedBaron: 5,
            infectionCount: 250,
            ritualType: 'void_death_items',    // 仪式类型：携带多个物品死亡
            ritualData: {
                items: [                       // 需要携带的物品列表
                    { id: 'minecraft:nether_star', count: 1 },
                    { id: 'ars_nouveau:wilden_tribute', count: 1 }
                ],
                dimension: 'minecraft:overworld',
                yMax: -62,
                needNight: true
            }
        }
    },
    {
        level: 4,
        questId: '5E065E9748790888',
        requirements: {
            wrenchUse: 1000,
            killedVampire: 500,
            killedHunter: 600,
            killedBaron: 9,
            infectionCount: 300,
            ritualType: 'empty_wait',          // 仪式类型：等待
            ritualData: {
                dimension: 'minecraft:the_end', // 末地
                x: 10000,                       // X坐标
                z: 10000,                       // Z坐标
                yMax: 5,                      // Y坐标要求（<=）
                radius: 5,                     // 坐标允许误差半径
                waitTime: 15,                   // 等待时间（秒）
                needEmpty: true                 // 是否需要空手
            }
        }
    },
    {
        level: 5,
        questId: '7B509A766C8BB052',
        requirements: {
            wrenchUse: 2000,
            killedVampire: 1000,
            killedHunter: 1000,
            killedBaron: 15,
            infectionCount: 400,
            ritualType: 'special_kill',        // 仪式类型：特殊击杀
            ritualData: {
                weaponIds: [                   // 允许的武器ID
                    'vampirism:heart_striker_ultimate',
                    'vampirism:heart_seeker_ultimate'
                ],
                weaponNbt: {                   // 武器NBT要求
                    EnhanceCount: 1000
                },
                targetEntity: 'vampirism:vampire', // 目标实体
                targetPos: {                   // 目标位置
                    x: 0,
                    y: 1,
                    z: 0,
                    radius: 1                  // 位置误差半径
                },
                dimension: 'minecraft:the_end', // 维度要求
                requiredItems: [               // 需要携带的物品
                    { id: 'baiyin:enddragon_cube', count: 1, consume: true }
                ]
            }
        }
    }
];

// 获取通用统计值
// 1.21.1 + KubeJS 关键坑：
//   1. ResourceLocation 构造函数私有化→必须用 ResourceLocation.parse()
//   2. MappedRegistry 的 value→key 和 StatType 内部 map 都使用 IdentityHashMap（引用相等），
//      所以自己 parse 出的 ResourceLocation 虽 equals 相同但 identity 不同，
//      直接丢给 Stats.CUSTOM.get(rl) 会在 Stat 构造里因 getKey()==null 抛 NPE。
//      必须先从 BuiltInRegistries.CUSTOM_STAT 中按键取回“已注册的同一个实例”。
//   3. player.getStats() 返回的是 KubeJS 的 PlayerStatsJS 包装，对应方法是 get(Stat<?>)
//      而不是原生的 getValue(Stat<?>)。
function getCustomStat(player, statId) {
    var BuiltInRegistries, Stats, ResourceLocation, parsedRl, registeredRl, stat;
    try {
        BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
        Stats = Java.loadClass('net.minecraft.stats.Stats');
        ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');
        parsedRl = ResourceLocation.parse(statId);
        // 按键反查，拿到注册表内的同一个 ResourceLocation 实例（避免 IdentityHashMap 丢失）
        registeredRl = BuiltInRegistries.CUSTOM_STAT.get(parsedRl);
        if (!registeredRl) {
            // 该统计根本没注册
            return 0;
        }
        stat = Stats.CUSTOM.get(registeredRl);
        if (stat) {
            // KubeJS PlayerStatsJS 暴露的是 get(Stat<?>)，内部会转调原生 getValue
            return player.getStats().get(stat);
        }
    } catch (e) {
        console.warn('[getCustomStat] 读取统计失败 statId=' + statId + ' err=' + e);
    }
    return 0;
}

// 检查玩家是否满足晋级条件
function checkLevelUpRequirements(player, config) {
    // 如果config为null（如已达到最高等级），返回不满足条件
    if (!config) {
        return { allMet: false, results: {} };
    }

    const stats = player.getStats();
    const req = config.requirements;

    const results = {
        wrenchUse: stats.getItemsUsed('create:wrench'),
        killedVampire: stats.getKilled('vampirism:vampire'),
        killedHunter: stats.getKilled('vampirism:hunter') + stats.getKilled('vampirism:hunter_imob'),
        killedBaron: stats.getKilled('vampirism:task_master_vampire'),
        infectionCount: getCustomStat(player, 'vampirism:infected_creatures'),
        voidDeathCompleted: false
    };

    // 检查虚空死亡仪式（需要在夜晚、虚空死亡、背包有指定物品）
    // 这个通过死亡事件单独处理，这里只检查持久数据
    results.voidDeathCompleted = player.getPersistentData().getBoolean(`void_death_ritual_${config.level}`);

    // 判断是否全部满足
    const allMet =
        results.wrenchUse >= req.wrenchUse &&
        results.killedVampire >= req.killedVampire &&
        results.killedHunter >= req.killedHunter &&
        results.killedBaron >= req.killedBaron &&
        results.infectionCount >= req.infectionCount &&
        results.voidDeathCompleted;

    return { allMet: allMet, results: results };
}

// 执行晋级
function executeLevelUp(server, player, config) {
    const playerName = player.username;

    // 执行FTB任务完成命令
    server.runCommandSilent(`/ftbquests change_progress ${playerName} complete ${config.questId}`);

    // 写入持久数据，标记该等级已完成检测
    player.getPersistentData().putBoolean(`level_up_completed_${config.level}`, true);
}

// 显示晋级进度
function showLevelUpProgress(player, config, results) {
    const req = config.requirements;
    player.tell(`§6=== 额外等级 ${config.level} 晋级进度 ===`);
    player.tell(`§7扳手使用: §${results.wrenchUse >= req.wrenchUse ? 'a' : 'c'}${results.wrenchUse}/${req.wrenchUse}`);
    player.tell(`§7击杀吸血鬼: §${results.killedVampire >= req.killedVampire ? 'a' : 'c'}${results.killedVampire}/${req.killedVampire}`);
    player.tell(`§7击杀猎人: §${results.killedHunter >= req.killedHunter ? 'a' : 'c'}${results.killedHunter}/${req.killedHunter}`);
    player.tell(`§7击杀特使: §${results.killedBaron >= req.killedBaron ? 'a' : 'c'}${results.killedBaron}/${req.killedBaron}`);
    player.tell(`§7生物感染数: §${results.infectionCount >= req.infectionCount ? 'a' : 'c'}${results.infectionCount}/${req.infectionCount}`);
    player.tell(`§7虚空仪式: ${results.voidDeathCompleted ? '§a已完成' : '§c未完成'}`);
}

// 属性配置表：values 直接配置额外加成值（无需基础值，无需计算增量）
const ATTRIBUTE_CONFIG = [
    {
        id: 'ars_nouveau:ars_nouveau.perk.spell_damage',
        name: '法术强度（即法术伤害加法）',
        values: {
            1: 2.0,
            2: 4.0,
            3: 6.5,
            4: 9.0,
            5: 12.0
        }
    },
    {
        id: 'minecraft:generic.max_health',
        name: '最大生命值',
        values: {
            1: 10,
            2: 15,
            3: 20,
            4: 25,
            5: 30
        }
    },
    {
        id: 'minecraft:generic.armor',
        name: '护甲值',
        values: {
            1: 10,
            2: 20,
            3: 30,
            4: 40,
            5: 50
        }
    },
    {
        id: 'ars_nouveau:ars_nouveau.perk.max_mana',
        name: '最大魔力',
        values: {
            1: 50,
            2: 100,
            3: 150,
            4: 200,
            5: 250
        }
    },
    {
        id: 'l2damagetracker:damage_reduction',
        name: '受到的伤害',
        values: {
            1: -0.2,
            2: -0.4,
            3: -0.6,
            4: -0.8,
            5: -1.0
        }
    }
];

// 加载需要的Java类
var $AttrModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier');
var $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');

// 应用单个属性（使用加法乘区修饰符）
function applySingleAttribute(player, attrConfig, level) {
    var attr = player.getAttribute(attrConfig.id);
    if (!attr) return;

    // 获取额外值
    var extraValue = attrConfig.values[level] || 0;

    // 使用 ResourceLocation 标识修饰符（1.21.1 API）
    var modifierId = $ResourceLocation.parse('baiyin:extralevel_bonus_' + attrConfig.id.replace(/:/g, '_'));

    // 移除旧的修饰符（如果存在）
    var existingModifier = attr.getModifier(modifierId);
    if (existingModifier) {
        attr['removeModifier(net.minecraft.world.entity.ai.attributes.AttributeModifier)'](existingModifier);
    }

    // 只有当有额外加成时才添加修饰符
    if (Math.abs(extraValue) > 0.001) {
        var modifier = new $AttrModifier(
            modifierId,
            extraValue,
            $AttrModifier.Operation.ADD_VALUE
        );
        attr.addTransientModifier(modifier);
    }
}

// 应用所有配置的属性
function applyAllAttributes(player, level) {
    for (const config of ATTRIBUTE_CONFIG) {
        applySingleAttribute(player, config, level);
    }
}

PlayerEvents.tick(event => {
    const player = event.player;
    const extraLevel = player.getPersistentData().getInt('extra_level');
    const persistent_extralevel = player.getPersistentData().getInt('persistent_extra_level');
    const playerId = player.username;
    const abilities = player.getAbilities();

    // 非吸血鬼君主，禁用额外等级
    if (getPlayerVampirism(player) !== 'v' && extraLevel !== 0) {
        player.getPersistentData().putInt('extra_level', 0);
        sendExtraLevelToClient(player);
        player.tell('§c你不是血族，失去额外君主等级');
    }
    if (getPlayerLordLevel(player) !== 5 && extraLevel !== 0) {
        player.getPersistentData().putInt('extra_level', 0);
        sendExtraLevelToClient(player);
        player.tell('§c你还不是生命巅峰存在，无法获得额外君主等级');
    }

    // 额外等级记忆功能
    if (getPlayerLordLevel(player) === 5 && getPlayerVampirism(player) === 'v' && extraLevel > persistent_extralevel) {
        player.getPersistentData().putInt('persistent_extra_level', extraLevel);
    }
    if (getPlayerVampirism(player) === 'v') {
        if (getPlayerLordLevel(player) === 5) {
            if (extraLevel < persistent_extralevel) {
                player.getPersistentData().putInt('extra_level', persistent_extralevel);
                sendExtraLevelToClient(player);
                player.tell('§d重新成为血族君主，往昔的经历浮现眼前，你恢复了曾经获得过的力量！');
                player.tell('§7你恢复了额外领主等级：' + persistent_extralevel);
            }
        }
    }

    // === 属性管理 ===
    applyAllAttributes(player, extraLevel);

    // 飞行
    const RemovekingFlight = 'remove_king_flight';
    if (extraLevel > 0) {
        player.persistentData.remove(RemovekingFlight);
        if (!abilities.mayfly) {
            abilities.mayfly = true;
            event.player.onUpdateAbilities();
        }
    } else if (!player.isCreative() && !player.isSpectator() && !player.persistentData.getBoolean(RemovekingFlight) && extraLevel === 0) {
        if (abilities.mayfly) {
            abilities.mayfly = false;
            abilities.flying = false;
            event.player.onUpdateAbilities();
            player.persistentData.putBoolean(RemovekingFlight, true);
        }
    }

    // 应用常态化药水效果（根据配置）
    var effectsConfig, existingEffect, effect
    if (extraLevel > 0) {
        // 查找当前等级对应的配置
        effectsConfig = EXTRA_LEVEL_EFFECTS_CONFIG.find(function (c) { return c.level === extraLevel; });
        if (effectsConfig && effectsConfig.effects) {
            for (effect of effectsConfig.effects) {
                // 检查是否已有该效果，避免频繁刷新
                existingEffect = player.getEffect(effect.id);
                if (!existingEffect || existingEffect.getDuration() < effect.duration * 10) {
                    // 当没有效果或效果剩余时间少于10秒时重新施加
                    event.server.runCommandSilent(`/effect give ${playerId} ${effect.id} ${effect.duration} ${effect.amplifier} true`);
                }
            }
        }
    }

    // 免疫大蒜
    if (extraLevel > 0 && player.hasEffect('vampirism:garlic')) {
        player.removeEffect('vampirism:garlic');
    }

    //4级之上免疫负面效果
    const negativeEffects = [];
    player.getActiveEffects().forEach(function (effectObj) {
        var mobEffect;
        var effectHolder;
        if (typeof effectObj.getEffect === 'function') {
            // MobEffectInstance
            effectHolder = effectObj.getEffect();
            mobEffect = effectHolder.value();
        } else if (typeof effectObj.value === 'function') {
            // Holder<MobEffect>
            effectHolder = effectObj;
            mobEffect = effectObj.value();
        } else {
            return;
        }
        if (mobEffect && !mobEffect.isBeneficial()) {
            negativeEffects.push(effectHolder);
        }
    });
    if (extraLevel > 3) {
        // 移除所有负面效果
        negativeEffects.forEach(negativeEffect => {
            player.removeEffect(negativeEffect);
        });
    }

    // === 晋级检测 ===
    // 只有吸血鬼君主才能晋级
    var serverTime, checkResult
    if (getPlayerVampirism(player) === 'v' && getPlayerLordLevel(player) === 5) {
        // 每100 tick 检测一次
        serverTime = event.server.getTickCount();
        if (serverTime % 100 === 0) {
            for (const config of LEVEL_UP_CONFIG) {
                // 跳过已完成的等级
                if (player.getPersistentData().getBoolean(`level_up_completed_${config.level}`)) {
                    continue;
                }
                // 跳过当前已达到或超过的等级
                if (extraLevel >= config.level) {
                    continue;
                }
                // 检查是否满足晋级条件
                checkResult = checkLevelUpRequirements(player, config);
                if (checkResult.allMet) {
                    executeLevelUp(event.server, player, config);
                }
            }
        }
    }
});

PlayerEvents.chat(event => {
    const player = event.player
    const message = event.message
    const extraLevel = player.getPersistentData().getInt('extra_level');

    //调试，清除赐封冷却时间
    if (message === "debug:clear_grant_cooldown") {
        player.getPersistentData().remove('last_grant_time');
        player.tell('§a赐封冷却时间已清除');
        event.cancel();
        return;
    }

    // ==================== 技能绑定处理 ====================
    // 检查是否有额外等级
    if (extraLevel > 0 && message === '@') {
        // 打开技能选择GUI
        openSkillSelectGUI(player);
        event.cancel();
        return;
    }

    // 处理@+数字绑定（保留快捷绑定方式）
    if (extraLevel > 0 && message.startsWith('@')) {
        var skillNum = parseInt(message.substring(1));
        if (!isNaN(skillNum) && skillNum >= 1 && skillNum <= 5) {
            var skill = SKILL_CONFIG.skills.find(function (s) { return s.id === skillNum; });
            if (skill) {
                player.getPersistentData().putInt('bound_skill', skillNum);
                player.tell('§a已绑定技能：' + skill.name);
                player.tell('§7' + skill.desc);
                event.cancel();
                return;
            }
        }
    }

    // ==================== 主动技能绑定处理 ====================
    // # 打开主动技能选择GUI
    if (extraLevel > 0 && message === '#') {
        openActiveSkillSelectGUI(player);
        event.cancel();
        return;
    }

    // 处理#+数字绑定（快捷绑定主动技能）
    if (extraLevel > 0 && message.startsWith('#')) {
        var activeSkillNum = parseInt(message.substring(1));
        if (!isNaN(activeSkillNum) && activeSkillNum >= 1 && activeSkillNum <= 3) {
            var activeSkill = ACTIVE_SKILL_CONFIG.skills.find(function (s) { return s.id === activeSkillNum; });
            if (activeSkill) {
                // 检查等级要求
                var canBind = false;
                if (activeSkill.id === 2) {
                    canBind = extraLevel === 5;
                } else {
                    canBind = extraLevel >= activeSkill.requiredLevel;
                }

                if (!canBind) {
                    var reqText = activeSkill.id === 2 ? '需要等级 = 5' : '需要等级 >= ' + activeSkill.requiredLevel;
                    player.tell('§c等级不足！' + reqText);
                    event.cancel();
                    return;
                }

                player.getPersistentData().putInt('bound_active_skill', activeSkillNum);
                player.tell('§a已绑定主动技能：' + activeSkill.name);
                player.tell('§7' + activeSkill.desc);
                event.cancel();
                return;
            }
        }
    }

    // 赐封功能：赐你荣耀
    var currentTime, lastGrantTime, cooldownMs, remainingMs, targetEntity, targetPlayer, targetId, remainingMinutes, targetLordLevel
    if (message === "赐你荣耀") {
        currentTime = Date.now();
        lastGrantTime = player.getPersistentData().getLong('last_grant_time') || 0;
        cooldownMs = 10 * 60 * 1000; // 10分钟冷却
        remainingMs = cooldownMs - (currentTime - lastGrantTime);

        // 检测玩家extraLevel是否为3、4或5
        if (extraLevel === 3 || extraLevel === 4 || extraLevel === 5) {
            // 获取玩家所看的实体
            targetEntity = player.rayTrace(5).entity;

            if (targetEntity && targetEntity.isPlayer()) {
                targetPlayer = targetEntity;
                targetId = targetPlayer.username;

                // 检测冷却
                if (remainingMs > 0) {
                    remainingMinutes = Math.ceil(remainingMs / 60000);
                    player.tell(`§c赐封冷却中，剩余时间：§6${remainingMinutes}分钟`);
                    event.cancel();
                    return;
                }

                // 检测次玩家是否为v
                if (getPlayerVampirism(targetPlayer) === 'v') {
                    // 检测次玩家领主等级
                    targetLordLevel = getPlayerLordLevel(targetPlayer);

                    if (extraLevel === 5) {
                        // extraLevel=5时：赐封君主（领主等级5）
                        if (targetLordLevel < 5) {
                            event.server.runCommandSilent(`/vampirism level vampirism:vampire 14 ${targetId}`);
                            event.server.runCommandSilent(`/vampirism lord-level 5 ${targetId}`);
                            event.server.runCommandSilent(`/advancement grant ${targetId} only vampirism:vampire/blood_cult`);

                            // 对次玩家显示title（晋升君主）
                            event.server.runCommandSilent(`/title ${targetId} title {"text":"你被赐封，晋升君主","color":"light_purple"}`);

                            // 对本玩家显示成功消息
                            player.tell('§d你赐封了一名玩家，它晋升为血族君主！');

                            // 记录冷却时间
                            player.getPersistentData().putLong('last_grant_time', currentTime);
                        } else {
                            player.tell('§c该玩家已经是君主或更高等级，无法赐封');
                        }
                    } else {
                        // extraLevel=3或4时：赐封男爵（领主等级1）
                        if (targetLordLevel <= 1) {
                            event.server.runCommandSilent(`/vampirism level vampirism:vampire 14 ${targetId}`);
                            event.server.runCommandSilent(`/vampirism lord-level 1 ${targetId}`);
                            event.server.runCommandSilent(`/advancement grant ${targetId} only vampirism:vampire/blood_cult`);

                            // 对次玩家显示title（晋升男爵）
                            event.server.runCommandSilent(`/title ${targetId} title {"text":"你被赐封，晋升男爵","color":"light_purple"}`);

                            // 对本玩家显示成功消息
                            player.tell('§d你赐封了一名玩家，它晋升为血族男爵！');

                            // 记录冷却时间
                            player.getPersistentData().putLong('last_grant_time', currentTime);
                        } else {
                            player.tell('§c该玩家已经是领主或更高等级，无法赐封');
                        }
                    }
                } else {
                    player.tell('§c该玩家不是血族，无法赐封');
                }
            } else {
                player.tell('§c请对准一名玩家');
            }
        } else {
            player.tell('§c你的额外等级不足，需要达到3级及以上才能赐封');
        }
    }
})
// ==================== 主动技能按键 ====================
NetworkEvents.dataReceived("lordExtraKey.active", (event) => {
    const player = event.player;
    const extraLevel = player.getPersistentData().getInt('extra_level');

    // 检查是否有额外等级
    if (extraLevel <= 0) {
        player.tell('§c你没有额外等级，无法使用主动技能！');
        return;
    }

    // 获取当前绑定的主动技能
    const boundActiveSkillId = player.getPersistentData().getInt('bound_active_skill');
    if (!boundActiveSkillId || boundActiveSkillId < 1 || boundActiveSkillId > 3) {
        player.tell('§c未绑定主动技能！请使用 #数字(1-3) 绑定技能');
        player.tell('§7输入 # 查看所有可用主动技能');
        return;
    }

    // 执行主动技能
    executeActiveSkill(player, event.server, boundActiveSkillId);
});
// ==================== 传送技能按键 ====================

NetworkEvents.dataReceived("lordExtraKey.teleport", (event) => {
    const player = event.player;
    const extraLevel = player.getPersistentData().getInt('extra_level');

    // 检查是否有额外等级
    if (extraLevel <= 0) {
        player.tell('§c你没有额外等级，无法使用技能！');
        return;
    }

    // 获取当前绑定的技能
    const boundSkillId = player.getPersistentData().getInt('bound_skill');
    if (!boundSkillId || boundSkillId < 1 || boundSkillId > 5) {
        player.tell('§c未绑定技能！请使用 @数字(1-5) 绑定技能');
        player.tell('§7输入 @ 查看所有可用技能');
        return;
    }

    // 检查冷却（使用系统时间毫秒，避免服务器重启导致的问题）
    const lastUseKey = 'skill_last_use';
    const lastUse = player.getPersistentData().getLong(lastUseKey) || 0;
    const currentTime = Date.now();
    const cooldownMs = SKILL_CONFIG.cooldown * 1000;
    var remainingSeconds;
    // 计算剩余冷却时间
    var remainingMs = lastUse + cooldownMs - currentTime;
    if (remainingMs > 0) {
        remainingSeconds = Math.ceil(remainingMs / 1000);
        player.tell('§c技能冷却中... 剩余 ' + remainingSeconds + ' 秒');
        return;
    }

    // 执行技能
    const skill = SKILL_CONFIG.skills.find(function (s) { return s.id === boundSkillId; });
    if (!skill) {
        player.tell('§c技能配置错误！');
        return;
    }

    // 完成FTB任务
    event.server.runCommandSilent(`/ftbquests change_progress ${player.username} complete ${skill.questId}`);

    // 播放末影人传送音效
    player.playNotifySound('entity.enderman.teleport', 'master', 1.0, 1.0);

    // 记录冷却时间
    player.getPersistentData().putLong(lastUseKey, currentTime);
});

// ==================== 仪式系统辅助函数 ====================

// 检查玩家是否为吸血鬼君主
function isVampireLord(player) {
    return getPlayerVampirism(player) === 'v' && getPlayerLordLevel(player) === 5;
}

// 获取玩家当前应进行的仪式等级配置
function getCurrentRitualConfig(player) {
    const extraLevel = player.getPersistentData().getInt('extra_level');
    const nextLevel = extraLevel + 1;
    if (nextLevel > 5) return null;

    const config = LEVEL_UP_CONFIG.find(function (c) { return c.level === nextLevel; });
    if (!config) return null;

    // 检查是否已完成该等级仪式
    const ritualDone = player.getPersistentData().getBoolean(`void_death_ritual_${nextLevel}`);
    if (ritualDone) return null;

    return config;
}

// 完成仪式并通知玩家
function completeRitual(event, player, level) {
    player.getPersistentData().putBoolean(`void_death_ritual_${level}`, true);

    event.server.scheduleInTicks(20, function () {
        const server = event.server;
        const playerName = player.username;
        server.runCommandSilent(`/title ${playerName} title {"text":"§5虚空仪式完成","color":"dark_purple"}`);
        server.runCommandSilent(`/title ${playerName} subtitle {"text":"§d仪式已达成，晋级条件满足！","color":"light_purple"}`);
    });
}

// 检查背包中是否有指定物品（支持多个物品）
function checkInventoryItems(player, items) {
    const inventory = player.inventory;
    const foundItems = [];
    var item, i, j, requiredItem;

    for (j = 0; j < items.length; j++) {
        requiredItem = items[j];
        var found = false;
        var foundSlot = -1;

        for (i = 0; i < inventory.getContainerSize(); i++) {
            item = inventory.getItem(i);
            if (item.id === requiredItem.id && item.count >= requiredItem.count) {
                found = true;
                foundSlot = i;
                break;
            }
        }

        if (!found) {
            return null;
        }
        foundItems.push({ slot: foundSlot, count: requiredItem.count });
    }

    return foundItems;
}

// 消耗背包中的物品
function consumeInventoryItems(player, items, slots) {
    var i, slotInfo;
    for (i = 0; i < slots.length; i++) {
        slotInfo = slots[i];
        player.inventory.getItem(slotInfo.slot).shrink(slotInfo.count);
    }
}

// 检查单个物品
function checkSingleItem(player, itemId) {
    const inventory = player.inventory;
    var i, item;
    for (i = 0; i < inventory.getContainerSize(); i++) {
        item = inventory.getItem(i);
        if (item.id === itemId) {
            return i;
        }
    }
    return -1;
}

// ==================== 仪式类型1：携带物品死亡 ====================
EntityEvents.death(event => {
    const entity = event.entity;
    if (!entity.isPlayer()) return;

    const player = entity;
    if (!isVampireLord(player)) return;

    const config = getCurrentRitualConfig(player);
    if (!config || config.requirements.ritualType !== 'void_death_item') return;

    const data = config.requirements.ritualData;
    const level = player.level;

    // 检查维度
    if (data.dimension && level.dimension !== data.dimension) return;

    // 检查Y坐标
    if (data.yMax !== undefined && player.y > data.yMax) return;

    // 检查夜晚
    if (data.needNight) {
        const dayTime = level.getDayTime() % 24000;
        if (dayTime < 12000) return;
    }

    // 检查物品
    const itemSlot = checkSingleItem(player, data.item);
    if (itemSlot === -1) return;

    // 消耗物品并完成仪式
    player.inventory.getItem(itemSlot).shrink(1);
    completeRitual(event, player, config.level);
});

// ==================== 仪式类型2：击杀特定实体 ====================
// 追踪玩家击杀计数
EntityEvents.death(event => {
    const source = event.source;
    if (!source || !source.player) return;

    const player = source.player;
    if (!isVampireLord(player)) return;

    const config = getCurrentRitualConfig(player);
    if (!config || config.requirements.ritualType !== 'kill_entities') return;

    const data = config.requirements.ritualData;
    const entity = event.entity;
    const level = player.level;

    // 检查维度
    if (data.dimension && level.dimension !== data.dimension) return;

    // 检查Y坐标
    if (data.yMax !== undefined && player.y > data.yMax) return;

    // 检查是否是目标实体
    const targetEntities = data.entities;
    var i, target;
    for (i = 0; i < targetEntities.length; i++) {
        target = targetEntities[i];
        if (entity.type === target.id) {
            // 增加击杀计数
            const killKey = `ritual_kill_${config.level}_${target.id}`;
            const currentKills = player.getPersistentData().getInt(killKey) || 0;
            const newKills = currentKills + 1;
            player.getPersistentData().putInt(killKey, newKills);

            // 检查是否完成所有击杀要求
            var allKilled = true;
            var j, checkTarget;
            for (j = 0; j < targetEntities.length; j++) {
                checkTarget = targetEntities[j];
                const checkKey = `ritual_kill_${config.level}_${checkTarget.id}`;
                const checkCount = player.getPersistentData().getInt(checkKey) || 0;
                if (checkCount < checkTarget.count) {
                    allKilled = false;
                    break;
                }
            }

            if (allKilled) {
                completeRitual(event, player, config.level);
            }
            break;
        }
    }
});

// ==================== 仪式类型3：携带多个物品死亡 ====================
EntityEvents.death(event => {
    const entity = event.entity;
    if (!entity.isPlayer()) return;

    const player = entity;
    if (!isVampireLord(player)) return;

    const config = getCurrentRitualConfig(player);
    if (!config || config.requirements.ritualType !== 'void_death_items') return;

    const data = config.requirements.ritualData;
    const level = player.level;

    // 检查维度
    if (data.dimension && level.dimension !== data.dimension) return;

    // 检查Y坐标
    if (data.yMax !== undefined && player.y > data.yMax) return;

    // 检查夜晚
    if (data.needNight) {
        const dayTime = level.getDayTime() % 24000;
        if (dayTime < 12000) return;
    }

    // 检查所有物品
    const itemSlots = checkInventoryItems(player, data.items);
    if (!itemSlots) return;

    // 消耗物品并完成仪式
    consumeInventoryItems(player, data.items, itemSlots);
    completeRitual(event, player, config.level);
});

// ==================== 仪式类型4：空手等待 ====================
// 使用tick事件检测玩家位置和状态（每秒检测一次）
PlayerEvents.tick(event => {
    const player = event.player;
    if (!isVampireLord(player)) return;

    const config = getCurrentRitualConfig(player);
    if (!config || config.requirements.ritualType !== 'empty_wait') return;

    // 每秒检测一次（20 ticks = 1秒）
    const serverTime = event.server.getTickCount();
    if (serverTime % 20 !== 0) return;

    const data = config.requirements.ritualData;
    const level = player.level;
    const waitStartKey = `ritual_wait_start_${config.level}`;
    const lastNotifyKey = `ritual_last_notify_${config.level}`;
    var waitStart = player.getPersistentData().getLong(waitStartKey);

    // 检查维度
    if (data.dimension && level.dimension !== data.dimension) {
        if (waitStart) {
            player.getPersistentData().remove(waitStartKey);
            player.getPersistentData().remove(lastNotifyKey);
            player.tell('§c仪式中断：不在正确的维度！');
        }
        return;
    }

    // 检查Y坐标
    if (data.yMax !== undefined && player.y > data.yMax) {
        if (waitStart) {
            player.getPersistentData().remove(waitStartKey);
            player.getPersistentData().remove(lastNotifyKey);
            player.tell('§c仪式中断：高度不符合要求！');
        }
        return;
    }

    // 检查坐标范围
    const dx = Math.abs(player.x - data.x);
    const dz = Math.abs(player.z - data.z);
    if (dx > data.radius || dz > data.radius) {
        if (waitStart) {
            player.getPersistentData().remove(waitStartKey);
            player.getPersistentData().remove(lastNotifyKey);
            player.getPersistentData().remove('ritual_in_area_' + config.level);
            player.tell('§c仪式中断：位置偏离目标区域！');
        }
        return;
    }

    // 玩家已在仪式区域内，检查是否全身空（主手、副手、背包、装备）
    const inAreaKey = 'ritual_in_area_' + config.level;
    const wasInArea = player.getPersistentData().getBoolean(inAreaKey);

    if (data.needEmpty) {
        // 检查主手和副手
        if (!player.getMainHandItem().isEmpty() || !player.getOffHandItem().isEmpty()) {
            if (waitStart) {
                player.getPersistentData().remove(waitStartKey);
                player.getPersistentData().remove(lastNotifyKey);
                player.tell('§c仪式中断：手中持有物品！');
            } else if (!wasInArea) {
                // 首次进入区域但条件不符合，提示一次
                player.getPersistentData().putBoolean(inAreaKey, true);
                player.tell('§c你感应到了虚空的力量...');
                player.tell('§7但你需要清空全身（背包、装备、手中）才能开始仪式');
            }
            return;
        }

        // 检查背包
        const inventory = player.inventory;
        var slot;
        for (slot = 0; slot < inventory.getContainerSize(); slot++) {
            if (!inventory.getItem(slot).isEmpty()) {
                if (waitStart) {
                    player.getPersistentData().remove(waitStartKey);
                    player.getPersistentData().remove(lastNotifyKey);
                    player.tell('§c仪式中断：背包中有物品！');
                } else if (!wasInArea) {
                    player.getPersistentData().putBoolean(inAreaKey, true);
                    player.tell('§c你感应到了虚空的力量...');
                    player.tell('§7但你需要清空全身（背包、装备、手中）才能开始仪式');
                }
                return;
            }
        }

        // 检查装备栏（头盔、胸甲、护腿、靴子）
        const armorSlots = [39, 38, 37, 36];
        var armorSlot;
        for (armorSlot = 0; armorSlot < armorSlots.length; armorSlot++) {
            if (!inventory.getItem(armorSlots[armorSlot]).isEmpty()) {
                if (waitStart) {
                    player.getPersistentData().remove(waitStartKey);
                    player.getPersistentData().remove(lastNotifyKey);
                    player.tell('§c仪式中断：身上装备未卸下！');
                } else if (!wasInArea) {
                    player.getPersistentData().putBoolean(inAreaKey, true);
                    player.tell('§c你感应到了虚空的力量...');
                    player.tell('§7但你需要清空全身（背包、装备、手中）才能开始仪式');
                }
                return;
            }
        }
    }

    // 条件满足，清除区域标记
    player.getPersistentData().remove(inAreaKey);

    // 所有条件满足，处理仪式进度
    if (!waitStart) {
        // 开始等待
        player.getPersistentData().putLong(waitStartKey, serverTime);
        player.getPersistentData().putLong(lastNotifyKey, serverTime);
        player.tell('§5仪式开始！你正在冥想虚空......');
        player.tell('§7需要等待 ' + data.waitTime + ' 秒');
    } else {
        // 检查是否满足等待时间
        const elapsedSeconds = Math.floor((serverTime - waitStart) / 20);
        const waitSeconds = data.waitTime;
        const remainingSeconds = waitSeconds - elapsedSeconds;

        if (elapsedSeconds >= waitSeconds) {
            // 完成仪式
            player.getPersistentData().remove(waitStartKey);
            player.getPersistentData().remove(lastNotifyKey);
            completeRitual(event, player, config.level);
        } else {
            // 每秒提示剩余时间
            const lastNotify = player.getPersistentData().getLong(lastNotifyKey) || 0;
            if (serverTime - lastNotify >= 20) {
                player.getPersistentData().putLong(lastNotifyKey, serverTime);
                player.tell('§5仪式进行中... 剩余 ' + remainingSeconds + ' 秒');
            }
        }
    }
});

// ==================== 仪式类型5：特殊击杀 ====================
EntityEvents.death(event => {
    const source = event.source;
    if (!source || !source.player) return;

    const player = source.player;
    if (!isVampireLord(player)) return;

    const config = getCurrentRitualConfig(player);
    if (!config || config.requirements.ritualType !== 'special_kill') return;

    const data = config.requirements.ritualData;
    const entity = event.entity;
    const level = player.level;

    // 检查维度
    if (data.dimension && level.dimension !== data.dimension) return;

    // 检查目标实体
    if (entity.type !== data.targetEntity) return;

    // 检查目标位置
    const dx = Math.abs(entity.x - data.targetPos.x);
    const dy = Math.abs(entity.y - data.targetPos.y);
    const dz = Math.abs(entity.z - data.targetPos.z);
    if (dx > data.targetPos.radius || dy > data.targetPos.radius || dz > data.targetPos.radius) return;

    // 检查武器
    const weapon = player.getMainHandItem();
    var validWeapon = false;
    var i, weaponId, nbtKey, nbtValue, customData, tag;
    for (i = 0; i < data.weaponIds.length; i++) {
        weaponId = data.weaponIds[i];
        if (weapon.id === weaponId) {
            validWeapon = true;
            break;
        }
    }
    if (!validWeapon) return;

    // 检查武器NBT
    if (data.weaponNbt) {
        customData = weapon.get($DataComponents.CUSTOM_DATA);
        if (!customData) return;
        tag = customData.copyTag();
        for (nbtKey in data.weaponNbt) {
            nbtValue = data.weaponNbt[nbtKey];
            if (tag.getInt(nbtKey) !== nbtValue) return;
        }
    }

    // 检查并消耗所需物品
    if (data.requiredItems) {
        const itemSlots = checkInventoryItems(player, data.requiredItems);
        if (!itemSlots) return;

        // 消耗物品
        var j, itemInfo;
        for (j = 0; j < data.requiredItems.length; j++) {
            itemInfo = data.requiredItems[j];
            if (itemInfo.consume) {
                const slot = itemSlots[j].slot;
                player.inventory.getItem(slot).shrink(itemInfo.count);
            }
        }
    }

    completeRitual(event, player, config.level);
});

// ==================== 调试命令 ====================
// 查看晋级进度
PlayerEvents.chat(event => {
    const player = event.player;
    const message = event.message;
    const extraLevel = player.getPersistentData().getInt('extra_level');
    const nextLevel = extraLevel + 1;
    const config = LEVEL_UP_CONFIG.find(c => c.level === nextLevel);
    const checkResult = checkLevelUpRequirements(player, config);

    // 查看当前晋级进度
    if (message === "levelupinfo") {
        if (nextLevel > 5) {
            player.tell('§a你已达到最高等级！');
            event.cancel();
            return;
        }

        if (config) {
            showLevelUpProgress(player, config, checkResult.results);
        }
        event.cancel();
    }

    // 重置虚空仪式状态（调试用，仅创造模式可用）
    if (message === "debug:reset_void") {
        if (!player.isCreative()) {
            player.tell('§c该命令仅创造模式可用！');
            event.cancel();
            return;
        }
        var resetI, resetJ, resetConfig, ritualData, target;
        for (resetI = 1; resetI <= 5; resetI++) {
            // 清除基础仪式标记
            player.getPersistentData().remove(`void_death_ritual_${resetI}`);
            // 清除等待计时器
            player.getPersistentData().remove(`ritual_wait_start_${resetI}`);

            // 清除击杀计数
            resetConfig = LEVEL_UP_CONFIG.find(function (c) { return c.level === resetI; });
            if (resetConfig && resetConfig.requirements.ritualData) {
                ritualData = resetConfig.requirements.ritualData;
                if (ritualData.entities) {
                    for (resetJ = 0; resetJ < ritualData.entities.length; resetJ++) {
                        target = ritualData.entities[resetJ];
                        player.getPersistentData().remove(`ritual_kill_${resetI}_${target.id}`);
                    }
                }
            }
        }
        player.tell('§a虚空仪式状态已重置（包含所有仪式类型数据）');
        event.cancel();
        return;
    }

    // 清除所有技能冷却（调试用，仅创造模式可用）
    if (message === "debug:clear_skill_cooldown") {
        if (!player.isCreative()) {
            player.tell('§c该命令仅创造模式可用！');
            event.cancel();
            return;
        }
        // 清除传送技能冷却
        player.getPersistentData().remove('skill_last_use');
        // 清除主动技能冷却
        player.getPersistentData().remove('active_skill_last_use_1');
        player.getPersistentData().remove('active_skill_last_use_2');
        player.getPersistentData().remove('active_skill_last_use_3');
        player.tell('§a所有技能冷却已清除！');
        event.cancel();
    }

    // 重置晋级状态（调试用，仅创造模式可用）
    if (message === "debug:reset_levelup") {
        if (!player.isCreative()) {
            player.tell('§c该命令仅创造模式可用！');
            event.cancel();
            return;
        }
        for (let i = 1; i <= 5; i++) {
            player.getPersistentData().remove(`level_up_completed_${i}`);
        }
        player.tell('§a晋级状态已重置');
        event.cancel();
    }

    // 完成当前晋级任务（调试用，仅创造模式可用）
    if (message === "debug:complete_levelup") {
        if (!player.isCreative()) {
            player.tell('§c该命令仅创造模式可用！');
            event.cancel();
            return;
        }
        if (nextLevel > 5) {
            player.tell('§c你已达到最高等级，无需晋级！');
            event.cancel();
            return;
        }

        if (!config) {
            player.tell('§c未找到当前等级配置！');
            event.cancel();
            return;
        }

        // 执行晋级
        executeLevelUp(event.server, player, config);
        player.tell('§a当前晋级任务已完成！');
        event.cancel();
    }
});

// ==================== 逃跑生物tick处理 ====================
LevelEvents.tick(event => {
    const level = event.level;
    const currentTime = Date.now();
    const serverTick = level.server.getTickCount();

    // 每20tick（1秒）检查一次，重新分配逃跑目标
    if (serverTick % 20 !== 0) return;

    // 按在线玩家为中心扫描 40 格范围内实体，并用 UUID 去重
    // （逃跑逻辑下方最大判定距离 30 格，40 格已留足余量）
    // 避免用世界边界 AABB 查询 —— 边界未收缩时返回 Infinity AABB，会被 Sable abort 并刷屏 ERROR
    var players = level.players;
    var seenUuid = {};
    var entities = [];
    players.forEach(function (p) {
        var nearby = p.level.getEntitiesWithin(p.boundingBox.inflate(40));
        nearby.forEach(function (e) {
            var id = e.getStringUuid();
            if (seenUuid[id]) return;
            seenUuid[id] = true;
            entities.push(e);
        });
    });

    entities.forEach(function (entity) {
        // 只处理有逃跑标记的生物
        if (!entity.getPersistentData) return;

        const isFleeing = entity.getPersistentData().getBoolean('fleeing_from_player');
        if (!isFleeing) return;

        const fleeEndTime = entity.getPersistentData().getLong('flee_end_time');

        // 检查逃跑时间是否结束
        if (currentTime >= fleeEndTime) {
            // 清除逃跑状态
            entity.getPersistentData().remove('fleeing_from_player');
            entity.getPersistentData().remove('flee_end_time');
            entity.getPersistentData().remove('flee_target_player');
            return;
        }

        // 获取要逃跑的玩家
        const playerUUID = entity.getPersistentData().getUUID('flee_target_player');
        const player = level.getPlayerByUUID(playerUUID);

        if (!player) {
            // 玩家不在线，清除逃跑状态
            entity.getPersistentData().remove('fleeing_from_player');
            entity.getPersistentData().remove('flee_end_time');
            entity.getPersistentData().remove('flee_target_player');
            return;
        }

        // 计算逃跑方向（从玩家指向怪物，即远离玩家的方向）
        var dx = entity.x - player.x;
        var dz = entity.z - player.z;
        var distance = Math.sqrt(dx * dx + dz * dz);

        // 检查距离，如果距离足够远则停止逃跑
        if (distance > 30) {
            // 距离足够远，停止逃跑
            entity.getNavigation().stop();
            entity.getPersistentData().remove('fleeing_from_player');
            entity.getPersistentData().remove('flee_end_time');
            entity.getPersistentData().remove('flee_target_player');
            return;
        }

        // 清除攻击目标（确保怪物不会尝试攻击玩家）
        entity.setTarget(null);

        // 重新计算逃跑目标坐标
        if (distance > 0) {
            var fleeDistance = 25;  // 逃跑距离
            var targetX = entity.x + (dx / distance) * fleeDistance;
            var targetZ = entity.z + (dz / distance) * fleeDistance;

            // 停止当前导航，重新设置目标
            entity.getNavigation().stop();
            entity.getNavigation().moveTo(targetX, entity.y, targetZ, 2.0);  // 速度设为2.0（更快）
        }
    });
});

// ==================== 吸血鬼生成抑制功能 ====================
// 在非吸血鬼森林群系中阻止吸血鬼和高级吸血鬼生成
EntityEvents.spawned(event => {
    var entity = event.entity;
    if (!entity) return;

    // 检查是否是吸血鬼相关实体
    var entityType = entity.type;
    if (entityType !== 'vampirism:vampire' && entityType !== 'vampirism:advanced_vampire') {
        return;
    }

    // 获取服务器级别的抑制状态
    var server = entity.level.server;
    if (!server) return;

    var vampireSpawnSuppressed = server.getPersistentData().getBoolean('vampire_spawn_suppressed');
    var vampireSpawnAdminForced = server.getPersistentData().getBoolean('vampire_spawn_admin_forced');
    // 逻辑：adminForced=true时强制允许生成（不抑制）；adminForced=false时根据suppressed决定
    if (vampireSpawnAdminForced) return;  // 管理员强制允许生成
    if (!vampireSpawnSuppressed) return;  // 玩家未启用抑制

    // 检查当前群系
    var pos = entity.blockPosition();
    var biomeHolder = entity.level.getBiome(pos);
    var biomeId;
    try {
        biomeId = biomeHolder.unwrap().left().get().location().toString();
    } catch (e) {
        biomeId = biomeHolder.toString();
    }
    if (biomeId !== 'vampirism:vampire_forest') {
        event.cancel();
    }
});

// ==================== 5级玩家绝对免疫 ====================
// 5级玩家免疫所有伤害，包括/kill指令
EntityEvents.beforeHurt(event => {
    var entity = event.entity;
    if (!entity || !entity.player) return;

    var player = entity;
    const extraLevel = player.getPersistentData().getInt('extra_level')

    // 只有5级玩家获得绝对免疫
    if (extraLevel === 5) {
        // 取消所有伤害事件
        event.cancel();
    }
});
