# GetDirectConnectLocalAddresses

Returns whether direct connect offers this player's local network addresses, as set by [SetDirectConnectLocalAddresses](/api/capi/relay/setdirectconnectlocaladdresses).

:::info
Direct connect is available from 6.2. It isn't available on Roblox or WebGL, and in JavaScript it runs only under Node, not in a browser.
:::

## Usage

```mdx-code-block
<BrowserWindow>
<Tabs>
<TabItem value="csharp" label="C#">
```

```csharp
bool include = <%= data.branding.codePrefix %>.RelayService.GetDirectConnectLocalAddresses();
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
bool include = <%= data.branding.codePrefix %>->getRelayService()->getDirectConnectLocalAddresses();
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
bool include = [[<%= data.branding.codePrefix %> relayService] getDirectConnectLocalAddresses];
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
boolean include = <%= data.branding.codePrefix %>.getRelayService().getDirectConnectLocalAddresses();
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
var include = <%= data.branding.codePrefix %>.relay.getDirectConnectLocalAddresses();
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
bool include = <%= data.branding.codePrefix %>.relayService.getDirectConnectLocalAddresses();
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
var include: bool = <%= data.branding.codePrefix %>.relay_service.get_direct_connect_local_addresses()
```

```mdx-code-block
</TabItem>
<TabItem value="lua" label="Lua">
```

```lua
local include = <%= data.branding.codePrefix %>.relay:getDirectConnectLocalAddresses()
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
