# SysGetCatalogItemCategory

Gets one of the app's item categories, with every language of its display name. Callable from Cloud Code and S2S only.

<PartialServop service_name="itemCatalog" operation_name="SYS_GET_CATALOG_ITEM_CATEGORY" />

## Method Parameters

Parameter | Description
--------- | -----------
category | The category to get.

`image` holds only the managed image's file name. `imageUrl` is its full URL, or null if the category has no managed image.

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
var category = "weapons";
var itemCatalogProxy = bridge.getItemCatalogServiceProxy();

var postResult = itemCatalogProxy.sysGetCatalogItemCategory(category);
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
    "operation": "SYS_GET_CATALOG_ITEM_CATEGORY",
    "data": {
        "category": "weapons"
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
        "gameId": "23403",
        "category": "weapons",
        "displayName": {
            "en": "Weapons",
            "fr": "Armes"
        },
        "image": "weapons.png",
        "imageExt": "https://cdn.example.com/icons/weapons.png",
        "customJson": {
            "tier": 2
        },
        "fallbackPrice": {
            "gems": 50
        },
        "hidden": false,
        "createdAt": 1765400000000,
        "updatedAt": 1765400000000,
        "version": 1,
        "imageUrl": "https://api.braincloudservers.com/files/portal/g/23403/metadata/itemCategories/weapons.png"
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
40616 | CLOUD_CODE_ONLY_METHOD | Called directly from a client. Call it from Cloud Code or S2S.
40358 | MISSING_REQUIRED_PARAMETER | A required parameter is missing.
41068 | ITEM_CATEGORY_NOT_CONFIGURED | The app has no item category with this name.

</details>
