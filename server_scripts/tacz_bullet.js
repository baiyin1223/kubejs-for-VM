ServerEvents.recipes((event) => {
  event.remove({ input: 'sentrymechanicalarm:unfinished_ammo' }) //移除哨戒动力臂模组子弹配方
  event.remove({ output: 'sentrymechanicalarm:unfinished_ammo' })
  // 移除 createimmersivetacz 的子弹配方（保留枪械和配件配方）
  event.remove({ id: 'createimmersivetacz:ammo/12g_shell' })
  event.remove({ id: 'createimmersivetacz:ammo/40mmhe_casing' })
  event.remove({ id: 'createimmersivetacz:ammo/gernade_casing' })
  event.remove({ id: 'createimmersivetacz:ammo/pneumatic_pistol_casing' })
  event.remove({ id: 'createimmersivetacz:ammo/rimmed_blunt_ap_casing' })
  event.remove({ id: 'createimmersivetacz:ammo/slap_casing' })
  event.remove({ id: 'createimmersivetacz:ammo/12g_shell_fill' })
  event.remove({ id: 'createimmersivetacz:ammo/40mmhe_casing_fill' })
  event.remove({ id: 'createimmersivetacz:ammo/gernade_casing_fill' })
  event.remove({ id: 'createimmersivetacz:ammo/pneumatic_pistol_casing_fill' })
  event.remove({ id: 'createimmersivetacz:ammo/rimmed_blunt_ap_casing_fill' })
  event.remove({ id: 'createimmersivetacz:ammo/slap_casing_fill' })

  // 子弹蓝图重置为空白蓝图
  event.shapeless('create:empty_schematic', ['baiyin:ammo_blueprint'])
})


// ServerEvents.recipes((event) => {
//   /** 配置区 */
//   const config = {
//     // 此物品+子弹即可合成子弹蓝图
//     蓝图材料: "create:empty_schematic",

//     // 作为子弹蓝图的物品--可以使用其他物品代替
//     蓝图物品: "tacz:ammo_blueprint",

//     // 如果为false，则只能通过机械手合成子弹蓝图，
//     // 开启此选项会绕过科技树限制，下界->烈焰人燃烧室->黄铜->机械手->子弹蓝图
//     子弹蓝图可以在工作台合成: true,

//     //  如果为false，则使用冲压机合成子弹

//     使用搅拌器合成子弹: false,

//     // 加热等级--合成子弹时，需要的加热等级
//     // 0为不加热，1为普通加热，2为超级加热,大于2时视为超级加热
//     加热等级: 0,

//     // 材料倍率--使用蓝图合成子弹时，需要的材料数量倍率，物品数量向上取整，计算后最小物品数量为1
//     材料倍率: 1,

//     // 子弹倍率--使用蓝图合成子弹时，合成出的子弹数量倍率，物品数量向下取整，计算后最小物品数量为1
//     子弹倍率: 1.5,
//   }




//   /** 代码区 */

//   /**
//    * 将 tacz 材料格式转换为 Ingredient JSON 格式
//    * tacz 材料的 item 字段可能是:
//    *   - 字符串: "minecraft:iron_ingot" 或 "#c:ingots/copper" (tag)
//    *   - 对象: {"item": "xxx"} 或 {"tag": "xxx"}
//    * Create 配方的 ingredients 需要 Ingredient 格式: {"item": "xxx"} 或 {"tag": "xxx"}
//    */
//   function toIngredient(material) {
//     if (typeof material === 'string') {
//       if (material.startsWith('#')) {
//         // "#c:ingots/copper" → {"tag": "c:ingots/copper"}
//         return { "tag": material.substring(1) }
//       }
//       return { "item": material }
//     }
//     if (typeof material === 'object') {
//       if (material.tag) return { "tag": material.tag }
//       if (material.item) return { "item": material.item }
//     }
//     return material
//   }

//   /**
//    * 创建带 DataComponent 匹配的 Ingredient (neoforge:components 类型)
//    * 用于匹配带有特定 AmmoId 的 tacz:ammo / tacz:ammo_blueprint
//    */
//   function componentIngredient(itemId, ammoId) {
//     return {
//       "type": "neoforge:components",
//       "items": itemId,
//       "components": {
//         "minecraft:custom_data": { "AmmoId": ammoId }
//       },
//       "strict": false
//     }
//   }

//   if (Platform.isLoaded("tacz") && Platform.isLoaded('create')) {
//     // 还原空白蓝图
//     event.shapeless(config.蓝图材料, [config.蓝图物品])
//     // 工作台合成子弹蓝图
//     if (config.子弹蓝图可以在工作台合成) {
//       event.shapeless(config.蓝图物品, [config.蓝图材料, 'tacz:ammo'])
//         .modifyResult((inventory, itemStack) => {
//           var i, item, cd, ammoId, json, nbt, result1, result2
//           for (i = 0; i < 9; i++) {
//             item = inventory.get(i)
//             if (item.id == 'tacz:ammo') {
//               // 调试：打印所有可能的数据访问方式
//               console.log('[蓝图调试] item.id: ' + item.id)
//               console.log('[蓝图调试] item.nbt: ' + item.nbt)
//               console.log('[蓝图调试] typeof item.nbt: ' + typeof item.nbt)
//               try { console.log('[蓝图调试] item.nbt.AmmoId: ' + (item.nbt && item.nbt.AmmoId)) } catch(e) { console.log('[蓝图调试] nbt.AmmoId error: ' + e) }
//               try { console.log('[蓝图调试] item.toJson(): ' + item.toJson()) } catch(e) { console.log('[蓝图调试] toJson error: ' + e) }
//               try { console.log('[蓝图调试] JSON.stringify(item.nbt): ' + JSON.stringify(item.nbt)) } catch(e) { console.log('[蓝图调试] stringify error: ' + e) }
//               try { console.log('[蓝图调试] item.components: ' + item.components) } catch(e) { console.log('[蓝图调试] components error: ' + e) }
//               try {
//                 cd = item.getComponent('minecraft:custom_data')
//                 console.log('[蓝图调试] getComponent custom_data: ' + cd)
//               } catch(e) { console.log('[蓝图调试] getComponent error: ' + e) }

//               // 尝试多种读取方式
//               ammoId = null

//               // 方式1: .nbt
//               if (item.nbt && item.nbt.AmmoId) {
//                 ammoId = item.nbt.AmmoId
//                 console.log('[蓝图调试] 方式1成功: ' + ammoId)
//               }

//               // 方式2: 从 toJson 解析
//               if (!ammoId) {
//                 try {
//                   json = JSON.parse(item.toJson().toString())
//                   if (json.components && json.components['minecraft:custom_data']) {
//                     ammoId = json.components['minecraft:custom_data'].AmmoId
//                     console.log('[蓝图调试] 方式2成功: ' + ammoId)
//                   } else if (json.nbt && json.nbt.AmmoId) {
//                     ammoId = json.nbt.AmmoId
//                     console.log('[蓝图调试] 方式2b成功: ' + ammoId)
//                   }
//                 } catch(e) { console.log('[蓝图调试] 方式2失败: ' + e) }
//               }

//               // 方式3: getNbt
//               if (!ammoId) {
//                 try {
//                   nbt = item.getNbt()
//                   if (nbt) {
//                     ammoId = nbt.getString('AmmoId') || nbt.AmmoId
//                     console.log('[蓝图调试] 方式3成功: ' + ammoId)
//                   }
//                 } catch(e) { console.log('[蓝图调试] 方式3失败: ' + e) }
//               }

//               if (ammoId) {
//                 // 尝试两种创建方式
//                 result1 = Item.of(config.蓝图物品 + '[minecraft:custom_data={AmmoId:"' + ammoId + '"}]')
//                 result2 = Item.of(config.蓝图物品 + '[custom_data={AmmoId:"' + ammoId + '"}]')
//                 console.log('[蓝图调试] result1: ' + result1)
//                 console.log('[蓝图调试] result1.toJson(): ' + result1.toJson())
//                 console.log('[蓝图调试] result2: ' + result2)
//                 console.log('[蓝图调试] result2.toJson(): ' + result2.toJson())
//                 return result1
//               } else {
//                 console.log('[蓝图调试] 所有读取方式均失败！')
//               }
//               break
//             }
//           }
//           return itemStack
//         })
//     }
//     var customs = {}
//     var _debugCount = 0
//     event.forEachRecipe({ 'type': "tacz:gun_smith_table_crafting" }, recipes => {
//       var json, materials, result, type, ammo, ammoCount, testItem
//       // json 解析
//       json = JSON.parse(recipes.json.toString())
//       materials = json.materials
//       result = json.result
//       type = result.type
//       ammo = result.id
//       ammoCount = result.count
//       // 调试日志（只打印前3个）
//       if (_debugCount < 3) {
//         console.log('[蓝图调试] recipe ammo: ' + ammo + ', type: ' + type)
//         testItem = Item.of(config.蓝图物品 + '[minecraft:custom_data={AmmoId:"' + ammo + '"}]')
//         console.log('[蓝图调试] testItem.toJson(): ' + testItem.toJson())
//         _debugCount++
//       }
//       // 过滤掉不是子弹的配方
//       if (type != 'ammo' || materials.some(function(mi) {
//         var itemArg
//         if (typeof mi.item === 'string' && mi.item.startsWith('#')) return false
//         if (typeof mi.item === 'object' && mi.item.tag) return false
//         // MC 1.21.1: ItemStack JSON uses "id" not "item"
//         itemArg = (typeof mi.item === 'object' && mi.item.item) ? { id: mi.item.item } : mi.item
//         return Item.of(itemArg).id == 'minecraft:air'
//       })) return
//       // id 解析&&子弹数量计算
//       var recipeIdParts = recipes.getId().split(':')
//       var mod = recipeIdParts[0]
//       var id = recipeIdParts[1]
//       var ammoParts = ammo.split(':')
//       var ammoMod = ammoParts[0]
//       var ammoId = ammoParts[1]
//       ammoCount = Math.max(Math.floor(ammoCount * config.子弹倍率), 1)
//       // 机械手制作子弹蓝图
//       customs[`tacz:create/deploying/${ammoMod}/${ammoId}`] = {
//         "type": "create:deploying",
//         "ingredients": [
//           { "item": config.蓝图材料 },
//           // TaCZ AmmoId 使用 neoforge:components ingredient 匹配特定弹药类型
//           componentIngredient('tacz:ammo', ammo)
//         ],
//         "results": [
//           Item.of(config.蓝图物品 + '[minecraft:custom_data={AmmoId:"' + ammo + '"}]').toJson()
//         ]
//       }
//       // 子弹生产配方
//       var recipeType = config.使用搅拌器合成子弹 ? 'mixing' : 'compacting'
//       // 注意: neoforge:components ingredient 与 Create 不兼容，改用普通物品匹配
//       // 蓝图作为“许可证”使用，不检查组件数据，输出始终返回正确的蓝图
//       var ammoIngredients = materials.reduce(function(ingredients, data) {
//         var mItem = data.item
//         var mCount = data.count
//         var itemCount = Math.max(Math.ceil((mCount != null ? mCount : 1) * config.材料倍率), 1)
//         return ingredients.concat(new Array(itemCount).fill(toIngredient(mItem)))
//       }, [{"item": config.蓝图物品}])
//       // Create CompactingRecipe 最多支持 64 个 ingredients
//       if (recipeType === 'compacting' && ammoIngredients.length > 64) {
//         console.warn('Skipping compacting recipe for ' + ammo + ': too many ingredients (' + ammoIngredients.length + ' > 64)')
//       } else {
//         customs[`tacz:create/ammo/${mod}/${id}`] = {
//           "type": `create:${recipeType}`,
//           "heatRequirement": config.加热等级 < 1 ? 'none' : config.加热等级 < 2 ? 'heated' : 'superheated',
//           ingredients: ammoIngredients,
//           results: [
//             Item.of('tacz:ammo[minecraft:custom_data={AmmoId:"' + ammo + '"}]', ammoCount).toJson(),
//             Item.of(config.蓝图物品 + '[minecraft:custom_data={AmmoId:"' + ammo + '"}]').toJson()
//           ]
//         }
//       }
//     })
//     // 添加配方
//     if (Object.keys(customs).length) {
//       Object.keys(customs).forEach(function(recipeId) {
//         var recipe = customs[recipeId]
//         event.custom(recipe).id(recipeId)
//       })
//     }
//   }
// })
