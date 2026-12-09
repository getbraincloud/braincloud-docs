# SetDirectConnectLocalAddresses

Sets whether direct connect offers this player's local network addresses. Two players behind the same router usually need them to connect to each other directly; without them, they usually use the lobby's server.

:::info
Direct connect is available from 6.2. It isn't available on Roblox or WebGL, and in JavaScript it runs only under Node, not in a browser.
:::

## Method Parameters

| Parameter | Description |
| --------- | ----------- |
| include | `true` to offer local network addresses. |

:::note

On by default on every platform except iOS, where using the local network may show the player a permission prompt. Turn it on for iOS only if your game already has that permission (`NSLocalNetworkUsageDescription` in its `Info.plist`).

:::

## Usage

```mdx-code-block
<BrowserWindow>
<Tabs>
<TabItem value="csharp" label="C#">
```

```csharp
<%= data.branding.codePrefix %>.RelayService.SetDirectConnectLocalAddresses(true);
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
<%= data.branding.codePrefix %>->getRelayService()->setDirectConnectLocalAddresses(true);
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
[[<%= data.branding.codePrefix %> relayService] setDirectConnectLocalAddresses:true];
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
<%= data.branding.codePrefix %>.getRelayService().setDirectConnectLocalAddresses(true);
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
<%= data.branding.codePrefix %>.relay.setDirectConnectLocalAddresses(true);
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
<%= data.branding.codePrefix %>.relayService.setDirectConnectLocalAddresses(true);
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
<%= data.branding.codePrefix %>.relay_service.set_direct_connect_local_addresses(true)
```

```mdx-code-block
</TabItem>
<TabItem value="lua" label="Lua">
```

```lua
<%= data.branding.codePrefix %>.relay:setDirectConnectLocalAddresses(true)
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
