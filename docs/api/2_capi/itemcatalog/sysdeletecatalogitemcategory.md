# SysDeleteCatalogItemCategory

Deletes an item category, and its managed image file if it has one. Callable from Cloud Code and S2S only.

The delete is refused while any item definition uses the category, REVOKED ones included. A category that only REVOKED item definitions use can be hidden instead, with [SysEditCatalogItemCategory](/api/capi/itemcatalog/syseditcatalogitemcategory).

<PartialServop service_name="itemCatalog" operation_name="SYS_DELETE_CATALOG_ITEM_CATEGORY" />

## Method Parameters

Parameter | Description
--------- | -----------
category | The category to delete.
version | The category's current version, or -1 to skip the version check.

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
var version = 2;
var itemCatalogProxy = bridge.getItemCatalogServiceProxy();

var postResult = itemCatalogProxy.sysDeleteCatalogItemCategory(category, version);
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
    "operation": "SYS_DELETE_CATALOG_ITEM_CATEGORY",
    "data": {
        "category": "weapons",
        "version": 2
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
    "data": null,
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
41070 | ITEM_CATEGORY_IN_USE | Item definitions use the category, REVOKED ones included. The message names up to 100 of them; if they are all REVOKED, hide the category instead.

</details>
