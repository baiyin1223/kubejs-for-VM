// ==========================================
// 按键注册 - 使用 KubeJS 7 原生 KeyBindEvents API
// 替代旧版 Architectury KeyMappingRegistry + ClientEvents.init
// （KubeJS 7 中 ClientEvents.init 已移除）
//
// 翻译键变更：
//   key.baiyin.lord_extra_teleport → key.kubejs.lord_extra_teleport
//   key.baiyin.lord_extra_active   → key.kubejs.lord_extra_active
//   类别保持为 key.baiyin.category
// ==========================================

// /* === 以下饰品属性辅助代码已迁移至 baiyin Java 模组 ===
// // ==========================================
// // 饰品属性修复：绕过注册表未冻结阶段 get() 返回 null 的问题
// // 方案：对 vanilla/NeoForge 属性使用静态 Holder 引用（Attributes 类字段）
// //       对第三方模组属性使用 DeferredHolder.create() 延迟绑定
// // ==========================================
// var $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
// var $AttributeModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
// var $Attributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
// var $DeferredHolder = Java.loadClass('net.neoforged.neoforge.registries.DeferredHolder')
// var $Registries = Java.loadClass('net.minecraft.core.registries.Registries')

// var ATTR_OP = {
//     'add_value': $AttributeModifier.Operation.ADD_VALUE,
//     'add_multiplied_base': $AttributeModifier.Operation.ADD_MULTIPLIED_BASE,
//     'add_multiplied_total': $AttributeModifier.Operation.ADD_MULTIPLIED_TOTAL
// }

// // 静态 Holder 映射：vanilla 属性在类加载时即可获得已绑定的 Holder
// var HOLDER_MAP = {}
// try { HOLDER_MAP['minecraft:max_health'] = $Attributes.MAX_HEALTH } catch(e) { console.warn('[baiyin] Failed to load Attributes.MAX_HEALTH: ' + e) }
// try { HOLDER_MAP['minecraft:attack_damage'] = $Attributes.ATTACK_DAMAGE } catch(e) { console.warn('[baiyin] Failed to load Attributes.ATTACK_DAMAGE: ' + e) }
// try { HOLDER_MAP['minecraft:armor'] = $Attributes.ARMOR } catch(e) { console.warn('[baiyin] Failed to load Attributes.ARMOR: ' + e) }
// try { HOLDER_MAP['minecraft:armor_toughness'] = $Attributes.ARMOR_TOUGHNESS } catch(e) { console.warn('[baiyin] Failed to load Attributes.ARMOR_TOUGHNESS: ' + e) }
// try { HOLDER_MAP['minecraft:knockback_resistance'] = $Attributes.KNOCKBACK_RESISTANCE } catch(e) { console.warn('[baiyin] Failed to load Attributes.KNOCKBACK_RESISTANCE: ' + e) }
// try { HOLDER_MAP['minecraft:luck'] = $Attributes.LUCK } catch(e) { console.warn('[baiyin] Failed to load Attributes.LUCK: ' + e) }
// // 1.21.1 中 block_reach/entity_reach 已移至 vanilla Attributes
// try { HOLDER_MAP['minecraft:block_interaction_range'] = $Attributes.BLOCK_INTERACTION_RANGE } catch(e) { console.warn('[baiyin] Failed to load Attributes.BLOCK_INTERACTION_RANGE: ' + e) }
// try { HOLDER_MAP['minecraft:entity_interaction_range'] = $Attributes.ENTITY_INTERACTION_RANGE } catch(e) { console.warn('[baiyin] Failed to load Attributes.ENTITY_INTERACTION_RANGE: ' + e) }
// // 兼容旧ID：neoforge:block_reach / neoforge:entity_reach 映射到 vanilla 1.21.1 属性
// try { HOLDER_MAP['neoforge:block_reach'] = $Attributes.BLOCK_INTERACTION_RANGE } catch(e) {}
// try { HOLDER_MAP['neoforge:entity_reach'] = $Attributes.ENTITY_INTERACTION_RANGE } catch(e) {}

// // DeferredHolder 缓存：第三方模组属性使用延迟绑定
// var DEFERRED_CACHE = {}

/**
 * 安全地向 Curios 属性 multimap 添加属性修饰符。
 * 尝试失败！！！！！kjs太难啦！
 * 优先使用静态 Holder（vanilla），否则使用 DeferredHolder（第三方模组）。
 * @param {Multimap} multimap - ctx.modifiers
 * @param {string} attrId - 属性ID，如 "minecraft:attack_damage"
 * @param {string} modId - 修饰符ID，如 "baiyin:xxx"
 * @param {number} amount - 数值
 * @param {string} operation - 操作类型 'add_value' / 'add_multiplied_base' / 'add_multiplied_total'
 */
// function safeModifyAttr(multimap, attrId, modId, amount, operation) {
//     let holder = HOLDER_MAP[attrId]
//     if (!holder) {
//         // 第三方模组属性：使用 DeferredHolder 延迟绑定
//         if (!DEFERRED_CACHE[attrId]) {
//             let rl = $ResourceLocation.parse(attrId)
//             DEFERRED_CACHE[attrId] = $DeferredHolder.create($Registries.ATTRIBUTE, rl)
//         }
//         holder = DEFERRED_CACHE[attrId]
//     }
//     multimap.put(holder, new $AttributeModifier($ResourceLocation.parse(modId), amount, ATTR_OP[operation] || ATTR_OP['add_value']))
// }
// === 迁移结束 === */
// KeyBindEvents 仅客户端存在；服务端无此 API，包裹一层防御避免 ReferenceError
if (typeof KeyBindEvents !== 'undefined') {
    KeyBindEvents.registry(event => {
        // 额外领主功能.位移技能按键（K键）
        event.register('lord_extra_teleport')
            .defaultKey('KEY_K')
            .category('key.baiyin.category');

        // 额外领主功能.主动技能按键（J键）
        event.register('lord_extra_active')
            .defaultKey('KEY_J')
            .category('key.baiyin.category');
    });
} else {
    console.info('[baiyin] Skip KeyBindEvents registration (not on client side).');
}

StartupEvents.registry("item", event => {
    // 基础物品
    event.create("baiyin:tacztable_ticket")//枪械工作台制作券
    event.create("baiyin:incomplete_creative_umbrella")//未完成的创造伞
    event.create("baiyin:insecticide")//杀虫剂
    event.create("baiyin:purifier")//净化剂
    //未完成的建筑胶囊
    event.create("uncompleted_capsule")//未完成的建筑胶囊

    // 关于星空的想法
    event.create('baiyin:thoughts_on_starrysky').rarity('epic').glow(true);
    // 顶尖造诣魔法笔记
    event.create('baiyin:toplevel_magic_notes').rarity('epic').glow(true);
    // 前往星空的通行证
    event.create('baiyin:starrysky_pass').rarity('epic').glow(true);
    // 顶尖机械技术笔记
    event.create('baiyin:toplevel_engineering_notes').rarity('epic').glow(true);
    // 血族转化钟
    event.create('baiyin:vampire_watch').rarity('epic').glow(true).maxStackSize(1);
    // 人类转化钟
    event.create('baiyin:human_watch').rarity('epic').glow(true).maxStackSize(1);
    // 猎人转化钟
    event.create('baiyin:hunter_watch').rarity('epic').glow(true).maxStackSize(1);
    // 狼人转化钟
    event.create('baiyin:werewolf_watch').rarity('epic').glow(true).maxStackSize(1);
    // /* === 以下饰品已迁移至 baiyin Java 模组 ===
    // // 终极转化钟
    // event.create('baiyin:final_watch')
    //     .rarity('uncommon')
    //     .glow(true)
    //     .tag('curios:charm')
    //     .attachCuriosCapability(
    //         CuriosJSCapabilityBuilder.create()
    //             .modifyAttribute(ctx => {
    //                 let m = ctx.modifiers
    //                 safeModifyAttr(m, "l2damagetracker:bow_strength", "baiyin:finalwatch_bowstrength", 4, 'add_value')//弹射物伤害
    //                 safeModifyAttr(m, "l2damagetracker:explosion_damage", "baiyin:finalwatch_explosiondamage", 4, 'add_value')//爆炸伤害
    //                 safeModifyAttr(m, "l2damagetracker:fire_damage", "baiyin:finalwatch_firedamage", 4, 'add_value')//火焰伤害
    //                 safeModifyAttr(m, "l2damagetracker:magic_damage", "baiyin:finalwatch_magicdamage", 4, 'add_value')//魔法伤害
    //                 safeModifyAttr(m, "ars_nouveau:ars_nouveau.perk.spell_damage", "baiyin:finalwatch_spelldamage", 2, 'add_value')//法术强度
    //             })
    //             .modifyAttributesTooltip((tooltips, stack) => {
    //                 tooltips.clear()
    //                 tooltips.add(Text.literal("§6作为护符佩戴时："));
    //                 tooltips.add(Text.literal(" "));
    //                 tooltips.add(Text.literal("§7✦+400%弹射物伤害"));
    //                 tooltips.add(Text.literal("§c✦+400%爆炸伤害"));
    //                 tooltips.add(Text.literal("§6✦+400%火焰伤害"));
    //                 tooltips.add(Text.literal("§d✦+400%魔法伤害"));
    //                 tooltips.add(Text.literal("§d✦+2法术强度（新生魔艺法术伤害，与魔法伤害属性乘算。举例：伤害魔符为5点，+2变为7点，7*500%=35点伤害）"));
    //                 return tooltips;
    //             })
    //     ).maxStackSize(1)
    // // === 迁移结束 === */
    // 损坏外星钟盘构件
    event.create('baiyin:damaged_clock_component').rarity('rare').glow(true);
    // 钟盘核心
    event.create('baiyin:watch_core').rarity('rare').glow(true);
    // 外星钟盘构件
    event.create('baiyin:clock_component').rarity('rare').glow(true);
    // 终末之殇材料块
    event.create('baiyin:enddragon_cube').rarity('epic').glow(true);
    // 空的终末容器
    event.create('baiyin:empty_end_container').rarity('uncommon').glow(false);
    // 末影龙之殇
    event.create('baiyin:end_container').rarity('epic').glow(true);
    // 未完成的终末之枪
    event.create('baiyin:incompleted_endgun').rarity('epic').glow(true);

    // /* === 以下饰品已迁移至 baiyin Java 模组 ===
    // // 蔷薇诗
    // event.create('baiyin:rose_invitation')
    //     .rarity('uncommon')
    //     .glow(true)
    //     .tag('curios:charm')
    //     .attachCuriosCapability(
    //         CuriosJSCapabilityBuilder.create()
    //             .modifyAttribute(ctx => {
    //                 let m = ctx.modifiers
    //                 safeModifyAttr(m, "ars_nouveau:ars_nouveau.perk.max_mana", "baiyin:rose_invitation_maxmana", 30, 'add_value')
    //                 safeModifyAttr(m, "ars_nouveau:ars_nouveau.perk.mana_regen", "baiyin:rose_invitation_manaregen", 1, 'add_value')
    //                 safeModifyAttr(m, "minecraft:luck", "baiyin:rose_invitation_luck", 2, 'add_value')
    //             })
    //     ).maxStackSize(1);

    // // 猩红戒指
    // event.create('baiyin:bloody_ring')
    //     .rarity('rare')
    //     .tag('curios:ring')
    //     .tag('vampirism:applicable_oil/armor')
    //     .attachCuriosCapability(
    //         CuriosJSCapabilityBuilder.create()
    //             .modifyAttribute(ctx => {
    //                 let m = ctx.modifiers
    //                 safeModifyAttr(m, "minecraft:attack_damage", "baiyin:bloodyring_attackdamage", 2, 'add_value')
    //                 safeModifyAttr(m, "l2damagetracker:crit_damage", "baiyin:bloodyring_critdamage", 0.3, 'add_value')
    //                 safeModifyAttr(m, "l2damagetracker:crit_rate", "baiyin:bloodyring_critrate", 0.1, 'add_value')
    //             })
    //     ).maxStackSize(1);

    // // 暮空薄翼
    // event.create('baiyin:fragile_wings')
    //     .rarity('rare')
    //     .tag('curios:back')
    //     .tag('vampirism:applicable_oil/armor')
    //     .attachCuriosCapability(
    //         CuriosJSCapabilityBuilder.create()
    //             .modifyAttribute(ctx => {
    //                 let m = ctx.modifiers
    //                 safeModifyAttr(m, "l2damagetracker:magic_damage", "baiyin:fragilewings_magicdamage", 1.0, 'add_value')
    //                 safeModifyAttr(m, "minecraft:max_health", "baiyin:fragilewings_maxhealth", 5, 'add_value')
    //                 safeModifyAttr(m, "vampirism:sundamage", "baiyin:fragilewings_sundamage", -0.2, 'add_value')
    //                 safeModifyAttr(m, "minecraft:armor", "baiyin:fragilewings_armor", 5, 'add_value')
    //             })
    //             .modifyAttributesTooltip((tooltips, stack) => {
    //                 tooltips.clear()
    //                 tooltips.add(Text.literal("§6作为背饰佩戴时："))
    //                 tooltips.add(Text.literal(" "))
    //                 tooltips.add(Text.literal("§d+100% 魔法伤害"))
    //                 tooltips.add(Text.literal("§a+5 最大生命"))
    //                 tooltips.add(Text.literal("§c-20% 受到的阳光伤害（如果玩家为吸血鬼）"))
    //                 tooltips.add(Text.literal("§9+5 护甲值"))
    //                 tooltips.add(Text.literal(" "))
    //                 tooltips.add(Text.literal("(当你完成任务书的§c血族线§r后，在血族任务书中能将其转化为§4黯息之翼§r)"))
    //                 return tooltips
    //             })
    //     ).maxStackSize(1);

    // // 黯息之翼
    // event.create("baiyin:gloomy_wings")
    //     .rarity("epic")
    //     .tag("curios:back")
    //     .tag('vampirism:applicable_oil/armor')
    //     .attachCuriosCapability(
    //         CuriosJSCapabilityBuilder.create()
    //             .modifyAttribute(ctx => {
    //                 let m = ctx.modifiers
    //                 safeModifyAttr(m, "l2damagetracker:magic_damage", "baiyin:gloomywings_magicdamage", 2.0, 'add_value')
    //                 safeModifyAttr(m, "minecraft:max_health", "baiyin:gloomywings_maxhealth", 10, 'add_value')
    //                 safeModifyAttr(m, "vampirism:sundamage", "baiyin:gloomywings_sundamage", -1, 'add_value')
    //                 safeModifyAttr(m, "minecraft:attack_damage", "baiyin:gloomywings_attackdamage", 4, 'add_value')
    //                 safeModifyAttr(m, "minecraft:armor", "baiyin:gloomywings_armor", 10, 'add_value')
    //                 safeModifyAttr(m, "l2damagetracker:damage_reduction", "baiyin:gloomywings_damagereduction", -0.5, 'add_value')
    //             })
    //             .modifyAttributesTooltip((tooltips, stack) => {
    //                 tooltips.clear()
    //                 tooltips.add(Text.literal("§6作为背饰佩戴时："))
    //                 tooltips.add(Text.literal(" "))
    //                 tooltips.add(Text.literal("§e获得创造模式飞行能力§r§8（无论白天还是夜晚）"))
    //                 tooltips.add(Text.literal("§d+200% 魔法伤害"))
    //                 tooltips.add(Text.literal("§a+10 最大生命"))
    //                 tooltips.add(Text.literal("§c-100% 受到的阳光伤害（如果玩家为吸血鬼）（但阳光下仍然会虚弱）"))
    //                 tooltips.add(Text.literal("§b+4 攻击伤害"))
    //                 tooltips.add(Text.literal("§9+10 护甲值"))
    //                 tooltips.add(Text.literal("§e-50% 受到的伤害"))
    //                 tooltips.add(Text.literal(" "))
    //                 tooltips.add(Text.literal("（当你完成任务书的§c血族线§r后，在血族任务书中可§b暮光薄翼§r转化为该物品）"))
    //                 tooltips.add(Text.literal("（获取路径只能成为血族领主，但为了平衡与游戏性，获得之后非吸血鬼玩家也能佩戴该饰品）"))
    //                 tooltips.add(Text.literal("（可用于制作更加强大的饰品§d夜烬的终末之翼§r）"))
    //                 return tooltips
    //             })
    //     ).maxStackSize(1);

    // //天眷秘戒
    // event.create("baiyin:heaven_ring")
    //     .rarity("rare")
    //     .glow(true)
    //     .tag("curios:ring")
    //     .attachCuriosCapability(
    //         CuriosJSCapabilityBuilder.create()
    //             .modifyAttribute(ctx => {
    //                 let m = ctx.modifiers
    //                 safeModifyAttr(m, "minecraft:max_health", "baiyin:heavenring_maxhealth", 10, 'add_value')
    //                 safeModifyAttr(m, "minecraft:armor", "baiyin:heavenring_armor", 3, 'add_value')
    //             })
    //             .modifyAttributesTooltip((tooltips, stack) => {
    //                 tooltips.add(Text.literal("§b天国之力守护着你，你将免疫所有负面效果！"))
    //                 return tooltips;
    //             })
    //     ).maxStackSize(1)
    // // === 迁移结束 === */

    // 抽奖券相关
    event.create("baiyin:raffle_ticket_fragment").tag("twilightforest:banned_uncraftables");
    event.create("baiyin:raffle_ticket_common").tag("twilightforest:banned_uncraftables");
    event.create('baiyin:raffle_ticket_rare').rarity('rare').glow(false).tag("twilightforest:banned_uncraftables");
    event.create('baiyin:raffle_ticket_epic').rarity('epic').glow(false).tag("twilightforest:banned_uncraftables");
    event.create('baiyin:raffle_ticket_legendary').rarity('uncommon').glow(true).tag("twilightforest:banned_uncraftables");

    // 蒸汽源力徽记
    event.create('baiyin:steam_source_emblem').rarity('rare').glow(true);

    // 血液水晶系列
    event.create('baiyin:blood_crystal').rarity('common');
    event.create('baiyin:pure_blood_crystal').rarity('uncommon');
    event.create('baiyin:magic_blood_crystal').rarity('rare');
    event.create('baiyin:epic_blood_crystal').rarity('rare');

    // /* === 以下饰品已迁移至 baiyin Java 模组 ===
    // // 夜烬的终末之翼
    // event.create('baiyin:end_wings')
    //     .maxStackSize(1)
    //     .tag('curios:back')
    //     .rarity('epic')
    //     .glow(true)
    //     .attachCuriosCapability(
    //         CuriosJSCapabilityBuilder.create()
    //             // 固定属性加成（使用 safeModifyAttr 绕过 DeferredHolder 未绑定崩溃）
    //             .modifyAttribute(ctx => {
    //                 let m = ctx.modifiers
    //                 safeModifyAttr(m, "minecraft:max_health", "baiyin:endwings_maxhealth", 20, 'add_value')
    //                 safeModifyAttr(m, "minecraft:luck", "baiyin:endwings_luck", 3, 'add_value')
    //                 safeModifyAttr(m, "minecraft:attack_damage", "baiyin:endwings_attackdamage", 10, 'add_value')
    //                 safeModifyAttr(m, "minecraft:knockback_resistance", "baiyin:endwings_knockback", 10, 'add_value')
    //                 safeModifyAttr(m, "neoforge:block_reach", "baiyin:endwings_blockreach", 3, 'add_value')
    //                 safeModifyAttr(m, "neoforge:entity_reach", "baiyin:endwings_entityreach", 3, 'add_value')
    //                 safeModifyAttr(m, "ars_nouveau:ars_nouveau.perk.max_mana", "baiyin:endwings_maxmana", 100, 'add_value')
    //                 safeModifyAttr(m, "ars_nouveau:ars_nouveau.perk.mana_regen", "baiyin:endwings_manaregen", 5, 'add_value')
    //                 safeModifyAttr(m, "l2damagetracker:crit_rate", "baiyin:endwings_critrate", 1, 'add_value')
    //                 safeModifyAttr(m, "l2damagetracker:crit_damage", "baiyin:endwings_critdamage", 2, 'add_value')
    //                 safeModifyAttr(m, "l2hostility:extra_difficulty", "baiyin:endwings_extradifficulty", 300, 'add_value')
    //                 safeModifyAttr(m, "l2damagetracker:damage_reduction", "baiyin:endwings_damagereduction", -0.8, 'add_value')
    //                 safeModifyAttr(m, "vampirism:sundamage", "baiyin:endwings_sundamage", -1, 'add_value')
    //             })
    //             //功能：无法掉落；猪灵；末影人；细雪
    //             .canDrop((slotContext, source, lootingLevel, recentlyHit, stack) => false)
    //             .makesPiglinsNeutral((slotContext, stack) => true)
    //             .isEnderMask((slotContext, enderMan, stack) => true)
    //             .canWalkOnPowderedSnow((slotContext, stack) => true)
    //             // 自定义Tooltip
    //             .modifyAttributesTooltip((tooltips, stack) => {
    //                 // 清空原有属性提示文本
    //                 tooltips.clear();
    //                 //自定义文本
    //                 tooltips.add(Text.literal("§e✦ 你将能像创造模式一样飞行，无论白昼还是黑夜 ✦"))
    //                 tooltips.add(Text.literal("§4✦ 虚空的庇佑：免疫一切负面药水效果 ✦§r"));
    //                 tooltips.add(Text.literal('§9✦ 末影的馈赠：+20 最大生命值，+10 击退抗性 ✦§r'));
    //                 tooltips.add(Text.literal('§6✦ 命运的力量：+10 攻击伤害，+3 幸运值 ✦§r'));
    //                 tooltips.add(Text.literal('§a✦ 视界的延伸：+3 方块/实体交互距离§r§8机械建造轻而易举，远距方块唾手可得§r§a ✦§r'));
    //                 tooltips.add(Text.literal('§5✦ 奥术的充盈：+100 最大魔力，+5 魔力再生 ✦§r'));
    //                 tooltips.add(Text.literal('§6✦ 暴击的狂怒：+100% 暴击率，+200%暴击伤害 ✦§r'));
    //                 tooltips.add(Text.literal('§e✦ 深渊的庇护：-80% 受到的伤害§8可与其它饰品叠加§r§e ✦§r'));
    //                 tooltips.add(Text.literal('§c✦ 血族之庇佑：如果玩家为吸血鬼，那么将免疫日光伤害，日光下也不会虚弱 ✦§r'));
    //                 tooltips.add(Text.literal('§b✦ 末影的伪装：末影人视你为同类 ✦§r'));
    //                 tooltips.add(Text.literal('§b✦ 猪灵的敬畏：下界猪灵对你俯首 ✦§r'));
    //                 tooltips.add(Text.literal('§b✦ 霜雪的行者：于细雪之上如履平地 ✦§r'));
    //                 tooltips.add(Text.literal('§4✦ 无畏之挑战：额外难度等级+300 ✦§r'));
    //                 tooltips.add(Text.literal('§7—————— 维度之力 ——————§r'));
    //                 tooltips.add(Text.literal('§8你将常态化获得以下buff'))
    //                 tooltips.add(Text.literal('§f✦ 主世界白昼✦：力量Ⅱ、生命恢复Ⅱ、急迫Ⅱ、饱和§r§8(如果玩家为吸血鬼，那么恢复满饮血值)§r'));
    //                 tooltips.add(Text.literal('§f✦ 主世界黑夜/其它维度✦：力量Ⅲ、生命恢复Ⅱ、急迫Ⅱ、魔力再生Ⅱ'));
    //                 // 必须返回修改后的tooltips列表，否则会丢失所有自定义文本
    //                 return tooltips;
    //             })
    //     );
    // // === 迁移结束 === */
});