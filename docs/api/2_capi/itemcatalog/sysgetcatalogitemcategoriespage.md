# SysGetCatalogItemCategoriesPage

Gets a page of the app's item categories, with every language of their display names. Callable from Cloud Code and S2S only.

<PartialServop service_name="itemCatalog" operation_name="SYS_GET_CATALOG_ITEM_CATEGORIES_PAGE" />

## Method Parameters

Parameter | Description
--------- | -----------
context | The query context: `pagination` (`rowsPerPage`, `pageNumber`), `searchCriteria` and `sortCriteria`.

The context's `searchCriteria` and `sortCriteria` can use `category`, `image`, `imageExt`, `hidden`, `createdAt`, `updatedAt` and `version`, and the properties of `displayName`, `customJson` and `fallbackPrice`, such as `displayName.en`, `customJson.tier` or `fallbackPrice.gems`. Without `sortCriteria` the categories aren't sorted.

Each category in `items` includes `imageUrl`, its managed image's full URL, or null if it has none.

To get another page, pass the returned `context` to [SysGetCatalogItemCategoriesPageOffset](/api/capi/itemcatalog/sysgetcatalogitemcategoriespageoffset).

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
var context = {
  "pagination": {
    "rowsPerPage": 50,
    "pageNumber": 1
  },
  "searchCriteria": {
    "hidden": false
  },
  "sortCriteria": {
    "category": 1
  }
};
var itemCatalogProxy = bridge.getItemCatalogServiceProxy();

var postResult = itemCatalogProxy.sysGetCatalogItemCategoriesPage(context);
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
    "operation": "SYS_GET_CATALOG_ITEM_CATEGORIES_PAGE",
    "data": {
        "context": {
            "pagination": {
                "rowsPerPage": 50,
                "pageNumber": 1
            },
            "searchCriteria": {
                "hidden": false
            },
            "sortCriteria": {
                "category": 1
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
        "context": "eyJzZWFyY2hDcml0ZXJpYSI6eyJoaWRkZW4iOmZhbHNlfSwic29ydENyaXRlcmlhIjp7ImNhdGVnb3J5IjoxfSwicGFnaW5hdGlvbiI6eyJyb3dzUGVyUGFnZSI6NTAsInBhZ2VOdW1iZXIiOjF9fQ",
        "results": {
            "count": 2,
            "page": 1,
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
            "moreBefore": false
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

</details>
