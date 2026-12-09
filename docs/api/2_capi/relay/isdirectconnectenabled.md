# IsDirectConnectEnabled

Returns whether this player takes part in direct connect, as set by [EnableDirectConnect](/api/capi/relay/enabledirectconnect).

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
bool enabled = <%= data.branding.codePrefix %>.RelayService.IsDirectConnectEnabled();
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
bool enabled = <%= data.branding.codePrefix %>->getRelayService()->isDirectConnectEnabled();
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
bool enabled = [[<%= data.branding.codePrefix %> relayService] isDirectConnectEnabled];
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
boolean enabled = <%= data.branding.codePrefix %>.getRelayService().isDirectConnectEnabled();
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
var enabled = <%= data.branding.codePrefix %>.relay.isDirectConnectEnabled();
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
bool enabled = <%= data.branding.codePrefix %>.relayService.isDirectConnectEnabled();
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
var enabled: bool = <%= data.branding.codePrefix %>.relay_service.is_direct_connect_enabled()
```

```mdx-code-block
</TabItem>
<TabItem value="lua" label="Lua">
```

```lua
local enabled = <%= data.branding.codePrefix %>.relay:isDirectConnectEnabled()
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
