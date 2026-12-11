# SysEditCatalogItemCategory

Updates an item category's display name, external image, custom JSON, fallback price or hidden flag, or removes its managed image. The category's name can't be changed. Callable from Cloud Code and S2S only.

<PartialServop service_name="itemCatalog" operation_name="SYS_EDIT_CATALOG_ITEM_CATEGORY" />

## Method Parameters

Parameter | Description
--------- | -----------
category | The category to update.
version | The category's current version, or -1 to skip the version check.
categoryData | The fields to change. A field left out is unchanged. See below.

### categoryData fields

Field | When present
----- | ------------
displayName | Replaces the display name. An object keyed by language code that must include the app's default language, each text 1 to 100 characters. Can't be null.
imageExt | Replaces the external image. Null or empty removes it.
customJson | Replaces the whole object; it isn't merged. Only `{}` clears it: null is ignored, as if left out.
fallbackPrice | Replaces the fallback price, by virtual currency name. Only `{}` clears it: null is ignored, as if left out.
hidden | `true` hides the category, and is refused while any item definition that isn't REVOKED uses it. `false` is always allowed. Null is ignored.
image | Can only remove the managed image, with null or empty, which also deletes its file. Upload a new image in the portal.

The response is the updated category, with `imageUrl` set to its managed image's URL, or null if it has none. If nothing changes, the category is returned as it was, at the same version.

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
var version = 1;
var categoryData = {
  "displayName": { "en": "Weapons & Armor", "fr": "Armes et armures" },
  "fallbackPrice": { "gems": 75 }
};
var itemCatalogProxy = bridge.getItemCatalogServiceProxy();

var postResult = itemCatalogProxy.sysEditCatalogItemCategory(category, version, categoryData);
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
    "operation": "SYS_EDIT_CATALOG_ITEM_CATEGORY",
    "data": {
        "category": "weapons",
        "version": 1,
        "categoryData": {
            "displayName": {
                "en": "Weapons & Armor",
                "fr": "Armes et armures"
            },
            "fallbackPrice": {
                "gems": 75
            }
        }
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
            "en": "Weapons & Armor",
            "fr": "Armes et armures"
        },
        "image": null,
        "imageExt": "https://cdn.example.com/icons/weapons.png",
        "customJson": {
            "tier": 2
        },
        "fallbackPrice": {
            "gems": 75
        },
        "hidden": false,
        "createdAt": 1765400000000,
        "updatedAt": 1765486400000,
        "version": 2,
        "imageUrl": null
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
40661 | ITEM_VERSION_MISMATCH | The category's version isn't the one given, or it was changed or deleted since it was read. Returned with HTTP status 202.
41070 | ITEM_CATEGORY_IN_USE | hidden is true, but item definitions that aren't REVOKED use the category. The message names up to 100 of them.
41072 | ITEM_CATEGORY_INVALID_IMAGE | categoryData sets image. The managed image can only be uploaded in the portal; this API can only remove it.
40660 | INVALID_PARAMETER_VALUE | A displayName text is empty or over 100 characters, displayName has no text for the app's default language, or a fallbackPrice currency or amount isn't valid.

</details>
