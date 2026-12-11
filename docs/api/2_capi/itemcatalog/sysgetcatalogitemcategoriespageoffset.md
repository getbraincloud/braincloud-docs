# SysGetCatalogItemCategoriesPageOffset

Gets another page of item categories, offset from the page an earlier [SysGetCatalogItemCategoriesPage](/api/capi/itemcatalog/sysgetcatalogitemcategoriespage) request returned. Callable from Cloud Code and S2S only.

<PartialServop service_name="itemCatalog" operation_name="SYS_GET_CATALOG_ITEM_CATEGORIES_PAGE_OFFSET" />

## Method Parameters

Parameter | Description
--------- | -----------
context | The encoded context returned by SysGetCatalogItemCategoriesPage, or by an earlier call to this method.
pageOffset | The number of pages to move, forward (positive) or back (negative). It never moves before the first page.

The response has the same form as SysGetCatalogItemCategoriesPage's.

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
var context = "eyJzZWFyY2hDcml0ZXJpYSI6eyJoaWRkZW4iOmZhbHNlfSwic29ydENyaXRlcmlhIjp7ImNhdGVnb3J5IjoxfSwicGFnaW5hdGlvbiI6eyJyb3dzUGVyUGFnZSI6NTAsInBhZ2VOdW1iZXIiOjF9fQ";
var pageOffset = 1;
var itemCatalogProxy = bridge.getItemCatalogServiceProxy();

var postResult = itemCatalogProxy.sysGetCatalogItemCategoriesPageOffset(context, pageOffset);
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
    "operation": "SYS_GET_CATALOG_ITEM_CATEGORIES_PAGE_OFFSET",
    "data": {
        "context": "eyJzZWFyY2hDcml0ZXJpYSI6eyJoaWRkZW4iOmZhbHNlfSwic29ydENyaXRlcmlhIjp7ImNhdGVnb3J5IjoxfSwicGFnaW5hdGlvbiI6eyJyb3dzUGVyUGFnZSI6NTAsInBhZ2VOdW1iZXIiOjF9fQ",
        "pageOffset": 1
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
        "context": "eyJzZWFyY2hDcml0ZXJpYSI6eyJoaWRkZW4iOmZhbHNlfSwic29ydENyaXRlcmlhIjp7ImNhdGVnb3J5IjoxfSwicGFnaW5hdGlvbiI6eyJyb3dzUGVyUGFnZSI6NTAsInBhZ2VOdW1iZXIiOjF9fQ",
        "results": {
            "count": 52,
            "page": 2,
            "items": [
                {
                    "gameId": "23403",
                    "category": "armor",
                    "displayName": {
                        "en": "Armor"
                    },
                    "image": null,
                    "imageExt": null,
                    "customJson": {},
                    "fallbackPrice": null,
                    "hidden": false,
                    "createdAt": 1765400000000,
                    "updatedAt": 1765400000000,
                    "version": 1,
                    "imageUrl": null
                },
                {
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
                }
            ],
            "moreAfter": false,
            "moreBefore": true
        }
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
40660 | INVALID_PARAMETER_VALUE | The context wasn't returned for this app.

</details>
