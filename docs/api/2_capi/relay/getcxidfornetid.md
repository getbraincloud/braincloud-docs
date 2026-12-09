# GetCxIdForNetId

Returns the RTT connection Id associated with a netId.

## Usage

```mdx-code-block
<BrowserWindow>
<Tabs>
<TabItem value="csharp" label="C#">
```

```csharp
<%= data.branding.codePrefix %>.RelayService.GetCxIdForNetId();
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
<%= data.branding.codePrefix %>->getRelayService()->getCxIdForNetId();
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
NSString *cxId = [[<%= data.branding.codePrefix %> relayService] getCxIdForNetId:netId];
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
String cxId = <%= data.branding.codePrefix %>.getRelayService().getCxIdForNetId(netId);
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
<%= data.branding.codePrefix %>.relay.getCxIdForNetId();
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
int aNetId = 2;
​
String cxId = _bc.relayService.getCxIdForNetId(aNetId);
```

```mdx-code-block
</TabItem>
<TabItem value="roblox" label="Roblox">
```

```lua
local aNetId = 2

local cxId = <%= data.branding.codePrefix %>.relay:getCxIdForNetId(aNetId)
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
local netId = 1

local cxId = <%= data.branding.codePrefix %>.relay:getCxIdForNetId(netId)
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
