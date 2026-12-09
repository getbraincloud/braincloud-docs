# GetNetIdForCxId

Returns the netId associated with a connection Id.

## Usage

```mdx-code-block
<BrowserWindow>
<Tabs>
<TabItem value="csharp" label="C#">
```

```csharp
<%= data.branding.codePrefix %>.RelayService.GetNetIdForCxId();
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
<%= data.branding.codePrefix %>->getRelayService()->getNetIdForCxId();
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
int netId = [[<%= data.branding.codePrefix %> relayService] getNetIdForCxId:cxId];
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
int netId = <%= data.branding.codePrefix %>.getRelayService().getNetIdForCxId(cxId);
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
<%= data.branding.codePrefix %>.relay.getNetIdForCxId();
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
String aCxId = "aaaaaaa";
​
int netId = _bc.relayService.getNetIdForCxId(aCxId);
```

```mdx-code-block
</TabItem>
<TabItem value="roblox" label="Roblox">
```

```lua
local aCxId = "aaaaaaa"

local netId = <%= data.branding.codePrefix %>.relay:getNetIdForCxId(aCxId)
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
local cxId = "55555:aaa-bbb-ccc-ddd:asdfjkl"

local netId = <%= data.branding.codePrefix %>.relay:getNetIdForCxId(cxId)
```

```mdx-code-block
</TabItem>
<TabItem value="cfs" label="Cloud Code">
```

```cfscript
// N/A
```

```mdx-code-block
</TabItem>
<TabItem value="r" label="Raw">
```

```r
// N/A
```

```mdx-code-block
</TabItem>
</Tabs>
</BrowserWindow>
```
