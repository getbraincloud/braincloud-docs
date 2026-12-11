# SysRetireCatalogItem

Retire the specified catalog item on the server.

<PartialServop service_name="itemCatalog" operation_name="SYS_RETIRE_CATALOG_ITEM" />

## Method Parameters
Parameter | Description
--------- | -----------
defId | Unique ID identifying catalog item. 
version | Version of catalog item being edited. 

## Usage

```mdx-code-block
<BrowserWindow>
<Tabs>
<TabItem value="csharp" label="C#">
```

```csharp
// Cloud Code only. To view example, switch to the Cloud Code tab
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
// Cloud Code only. To view example, switch to the Cloud Code tab
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
// Cloud Code only. To view example, switch to the Cloud Code tab
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
// Cloud Code only. To view example, switch to the Cloud Code tab
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
// Cloud Code only. To view example, switch to the Cloud Code tab
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
// Cloud Code only. To view example, switch to the Cloud Code tab
```

```mdx-code-block
</TabItem>
<TabItem value="roblox" label="Roblox">
```

```lua
-- N/A
```

```mdx-code-block
</TabItem>
<TabItem value="gdscript" label="GDScript">
```

```gdscript
N/A
```

```mdx-code-block
</TabItem>
<TabItem value="lua" label="Lua">
```

```lua
-- Cloud Code only. To view example, switch to the Cloud Code tab
```

```mdx-code-block
</TabItem>
<TabItem value="cfs" label="Cloud Code">
```

```cfscript
var defId = "sword001";
var version = 1;
var itemCatalogProxy = bridge.getItemCatalogServiceProxy();

var postResult = itemCatalogProxy.sysRetireCatalogItem(defId, version);
if (postResult.status == 200) {
    // Success!
}
```

```mdx-code-block
</TabItem>
<TabItem value="r" label="Raw">
```

```r
{
    "service": "itemCatalog",
    "operation": "SYS_RETIRE_CATALOG_ITEM",
    "data": {
        "defId": "sword001",
        "version": 1
    }
}
```

```mdx-code-block
</TabItem>
</Tabs>
</BrowserWindow>
```

<details>
<summary>JSON Response</summary>

```json
{
    "data": {
        "defId": "sword001",
        "name": "Cherry Sword",
        "desc": "A crimson sword whose blade was forged in Cherry Kool-aid!",
        "type": "ITEM",
        "category": "sword",
        "tags": [
            "weapon",
            "pointy",
            "crimson",
            "cherry"
        ],
        "buyPrice": {
            "coins": 250
        },
        "sellPrice": {
            "coins": 180
        },
        "image": "//cherrySword.jpg",
        "resourceGroup": "equipment.asset",
        "resourceTag": "sword001",
        "meta": {
            "speed": 80,
            "damage": 10,
            "accuracy": 85,
            "range": 7
        },
        "initData": {
            "condition": 100,
            "bonus": 0
        },
        "pState": "RETIRED",
        "publishedAt": 1567192243524,
        "createdAt": 1567192113061,
        "updatedAt": 1567192275046,
        "version": 5,
        "stackable": false,
        "consumable": false,
        "uses": null,
        "coolDownSecs": 0,
        "recoverySecs": 0,
        "activatable": false,
        "statusName": null,
        "activeSecs": null,
        "tradable": false,
        "blockchain": false,
        "blockchainDefId": null
    },
    "status": 200
}
```
</details>

<details>
<summary>Common Error Code</summary>

### Status Codes

Code | Name | Description
---- | ---- | -----------
41074 | ITEM_CATEGORY_HIDDEN | The item definition is REVOKED and its category is hidden. Un-hide the category, with [SysEditCatalogItemCategory](/api/capi/itemcatalog/syseditcatalogitemcategory), before changing its state.

</details>
