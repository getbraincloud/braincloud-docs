# GetConnectionType

Returns how this player is connecting or connected to the other players: `WEBSOCKET`, `TCP` or `UDP` to a relay server (in C++, `WS`, `WSS`, `TCP` or `UDP`), `DIRECT` peer to peer, or `INVALID` when not connecting or connected.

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
RelayConnectionType connectionType = <%= data.branding.codePrefix %>.RelayService.ConnectionType;
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
eRelayConnectionType connectionType = <%= data.branding.codePrefix %>->getRelayService()->getConnectionType();
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
BCRelayConnectionType connectionType = [[<%= data.branding.codePrefix %> relayService] getConnectionType];
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
RelayConnectionType connectionType = <%= data.branding.codePrefix %>.getRelayService().getConnectionType();
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
// <%= data.branding.codePrefix %>.relay.ConnectionType.WEBSOCKET, DIRECT or INVALID
var connectionType = <%= data.branding.codePrefix %>.relay.getConnectionType();
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
RelayConnectionType connectionType = <%= data.branding.codePrefix %>.relayService.getConnectionType();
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
# "ws", "tcp", "udp", "direct" or "invalid" (BrainCloudRelay.CONNECTION_TYPE_*)
var connection_type: String = <%= data.branding.codePrefix %>.relay_service.get_connection_type()
```

```mdx-code-block
</TabItem>
<TabItem value="lua" label="Lua">
```

```lua
-- <%= data.branding.codePrefix %>.relay.ConnectionType.WEBSOCKET, TCP, UDP, DIRECT or INVALID
local connectionType = <%= data.branding.codePrefix %>.relay:getConnectionType()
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
