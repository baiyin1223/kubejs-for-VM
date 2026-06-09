
// ============================================
// 闪电伤害 → 魔法伤害 类型转换
// 使用HIGHEST优先级注册，抢在L2Hostility摄魂词条之前拦截
// 保持数值不变，将伤害类型改为MAGIC（无视护甲和物理免疫）
// ============================================
var $DamageTypes_startup = Java.loadClass('net.minecraft.world.damagesource.DamageTypes');
var $EventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority');
var $LivingIncomingDamageEvent = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent');
var $NeoForge = Java.loadClass('net.neoforged.neoforge.common.NeoForge');

$NeoForge.EVENT_BUS.addListener($EventPriority.HIGHEST, false, $LivingIncomingDamageEvent, function (event) {
    var source = event.getSource();
    if (!source) return;

    // 是否为闪电伤害
    if (!source.is($DamageTypes_startup.LIGHTNING_BOLT)) return;

    var entity = event.getEntity();
    var amount = event.getAmount();

    // 取消原始闪电伤害
    event.setCanceled(true);

    // 以相同数值重新施加魔法伤害
    var killSource = entity.damageSources().source($DamageTypes_startup.MAGIC);
    entity.attack(killSource, amount);
});

ItemEvents.modification(event => {
    event.modify([Item.of('vampirism:blood_bottle[damage=9]')], item => {
        item.setMaxStackSize(16)
    })
});

// ============================================
// 武器强化系统 - 攻击伤害配置
// baseDamage: 武器基础攻击伤害
// damagePerEnhance: 每次强化增加的攻击伤害
// ============================================

const ENHANCE_DAMAGE_CONFIG = {
    'vampirism:heart_striker_normal': {
        baseDamage: 0.0,
        damagePerEnhance: 0.3
    },
    'vampirism:heart_striker_enhanced': {
        baseDamage: 0.0,
        damagePerEnhance: 0.4
    },
    'vampirism:heart_striker_ultimate': {
        baseDamage: 0.0,
        damagePerEnhance: 0.5
    },
    'vampirism:heart_seeker_normal': {
        baseDamage: 0.0,
        damagePerEnhance: 0.3
    },
    'vampirism:heart_seeker_enhanced': {
        baseDamage: 0.0,
        damagePerEnhance: 0.4
    },
    'vampirism:heart_seeker_ultimate': {
        baseDamage: 0.0,
        damagePerEnhance: 0.5
    }
};

// 1.21: AttributeModifier 使用 ResourceLocation 作为标识符（替代旧版的 UUID）
var $AttributeModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier');
var $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');
var $EquipmentSlotGroup = Java.loadClass('net.minecraft.world.entity.EquipmentSlotGroup');
var $Attributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes');

// 监听物品属性修改事件（NeoForge 1.21: addModifier 需要 EquipmentSlotGroup 参数，替代旧版的 slotType 检查）
NativeEvents.onEvent('net.neoforged.neoforge.event.ItemAttributeModifierEvent', event => {
    let itemStack, enhanceCount, attackBonus, itemId, config;

    itemStack = event.getItemStack();

    if (!itemStack) {
        return;
    }

    // 确保物品在配置中
    itemId = itemStack.id;
    config = ENHANCE_DAMAGE_CONFIG[itemId];
    if (!config) {
        return;
    }

    // KubeJS 7: customData 属性映射到 DataComponents.CUSTOM_DATA 组件，返回 CompoundTag
    let customData = itemStack.customData;
    enhanceCount = (customData && !customData.isEmpty()) ? customData.getInt('EnhanceCount') : 0;

    // 先添加0值来"移除"原有基础伤害
    // 1.21: AttributeModifier(ResourceLocation id, double amount, Operation operation)
    event.addModifier(
        $Attributes.ATTACK_DAMAGE,
        new $AttributeModifier(
            $ResourceLocation.parse('kubejs:weapon_base_damage'),
            0,
            $AttributeModifier.Operation.ADD_VALUE
        ),
        $EquipmentSlotGroup.MAINHAND
    );

    // 根据EnhanceCount计算并添加总伤害
    attackBonus = config.baseDamage + (enhanceCount * config.damagePerEnhance);

    event.addModifier(
        $Attributes.ATTACK_DAMAGE,
        new $AttributeModifier(
            $ResourceLocation.parse('kubejs:weapon_enhance'),
            attackBonus,
            $AttributeModifier.Operation.ADD_VALUE
        ),
        $EquipmentSlotGroup.MAINHAND
    );
});

StartupEvents.registry('fluid', event => {
    event.create('pure_blood', 'thin')
        .tint(0xFF6347)
    event.create('magic_blood', 'thin')
        .tint(0xA20055)
    event.create('epic_blood', 'thin')
        .tint(0xE81570)
})

// ============================================
// 退避技能 - 怪物目标锁定拦截
// 防止逃跑中的怪物锁定玩家
// ============================================
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingChangeTargetEvent', function (event) {
    var entity = event.entity;
    if (!entity || !entity.getPersistentData) return;

    // 检查是否处于逃跑状态
    var isFleeing = entity.getPersistentData().getBoolean('fleeing_from_player');
    if (!isFleeing) return;

    // 检查逃跑时间是否已过
    var fleeEndTime = entity.getPersistentData().getLong('flee_end_time');
    if (Date.now() >= fleeEndTime) {
        // 逃跑时间已过，清除状态
        entity.getPersistentData().remove('fleeing_from_player');
        entity.getPersistentData().remove('flee_end_time');
        entity.getPersistentData().remove('flee_target_player');
        return;
    }

    // 获取要逃离的玩家UUID
    var fleePlayerUUID = entity.getPersistentData().getUUID('flee_target_player');
    var newTarget = event.newTarget;

    // 如果新目标是要逃离的玩家，取消目标设置并强制逃跑
    if (newTarget && newTarget.uuid && newTarget.uuid.toString() === fleePlayerUUID.toString()) {
        event.setCanceled(true);

        // 获取玩家实体来计算逃跑方向
        var player = event.entity.level.getPlayerByUUID(fleePlayerUUID);
        if (player) {
            var dx = entity.x - player.x;
            var dz = entity.z - player.z;
            var distance = Math.sqrt(dx * dx + dz * dz);

            if (distance > 0) {
                var fleeDistance = 25;
                var targetX = entity.x + (dx / distance) * fleeDistance;
                var targetZ = entity.z + (dz / distance) * fleeDistance;
                entity.getNavigation().stop();
                entity.getNavigation().moveTo(targetX, entity.y, targetZ, 2.0);
            }
        }
    }
});