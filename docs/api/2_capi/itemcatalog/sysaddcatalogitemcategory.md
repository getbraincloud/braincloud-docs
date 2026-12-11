# SysAddCatalogItemCategory

Creates an item category for the app. Item definitions can then use it as their category. Callable from Cloud Code and S2S only.

:::info
An app that already has item definitions but no item categories must first generate its categories from those item definitions, in the portal. Until then this call is refused with `ITEM_CATEGORIES_NOT_GENERATED`. An app with no item definitions can add its first category directly.
:::

<PartialServop service_name="itemCatalog" operation_name="SYS_ADD_CATALOG_ITEM_CATEGORY" />

## Method Parameters

Parameter | Description
--------- | -----------
category | The category's name, used as its id. 1 to 50 letters, digits, underscores and hyphens. Case-sensitive, and can't be changed later.
categoryData | The category's fields. See below.

### categoryData fields

Field | Description
----- | -----------
displayName | Required. The category's display name, as an object keyed by language code, such as `{ "en": "Weapons" }`. Must include the app's default language. Each text is 1 to 100 characters.
imageExt | Optional. An external image for the category, usually a URL. Any string; it isn't validated.
customJson | Optional. Any JSON object for the app's own use. It isn't validated. Empty if left out or null.
fallbackPrice | Optional. A price by virtual currency name, such as `{ "gems": 50 }`. Each amount is a whole number greater than zero, validated as an item definition's buy price is. None if left out or null.
hidden | Optional. `true` hides the category, so only REVOKED item definitions can use it. `false` if left out or null.

The category's managed image (`image`) can't be set through this API. Upload it in the portal.

The response is the new category. Its `imageUrl` is null, since a new category has no managed image.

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
var categoryData = {
  "displayName": { "en": "Weapons", "fr": "Armes" },
  "imageExt": "https://cdn.example.com/icons/weapons.png",
  "customJson": { "tier": 2 },
  "fallbackPrice": { "gems": 50 },
  "hidden": false
};
var itemCatalogProxy = bridge.getItemCatalogServiceProxy();

var postResult = itemCatalogProxy.sysAddCatalogItemCategory(category, categoryData);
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
    "operation": "SYS_ADD_CATALOG_ITEM_CATEGORY",
    "data": {
        "category": "weapons",
        "categoryData": {
            "displayName": {
                "en": "Weapons",
                "fr": "Armes"
            },
            "imageExt": "https://cdn.example.com/icons/weapons.png",
            "customJson": {
                "tier": 2
            },
            "fallbackPrice": {
                "gems": 50
            },
            "hidden": false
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
            "en": "Weapons",
            "fr": "Armes"
        },
        "image": null,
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
41069 | ITEM_CATEGORY_ALREADY_EXISTS | The app already has a category with this name.
41073 | ITEM_CATEGORIES_NOT_GENERATED | The app has item definitions but no item categories. Generate its categories in the portal first.
41072 | ITEM_CATEGORY_INVALID_IMAGE | categoryData sets image. The managed image can only be uploaded in the portal; this API can only remove it.
40660 | INVALID_PARAMETER_VALUE | A displayName text is empty or over 100 characters, displayName has no text for the app's default language, or a fallbackPrice currency or amount isn't valid.

</details>
