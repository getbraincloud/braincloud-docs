# EnableDirectStatus

Sends `DIRECT_STATUS` messages to the [system callback](/api/capi/relay/registersystemcallback), showing direct connect progress for a loading screen or HUD. Off by default; without it, the lobby's `ROOM_PROGRESS` event gives a coarser view.

:::info
Direct connect is available from 6.2. It isn't available on Roblox or WebGL, and in JavaScript it runs only under Node, not in a browser.
:::

## Method Parameters

| Parameter | Description |
| --------- | ----------- |
| enable | `true` to send `DIRECT_STATUS` to the system callback, `false` to stop. |

:::note

- `DIRECT_STATUS` is sent when the system callback is registered, whenever the status changes, and once a second while a timer is running.
- It never contains addresses. See [RegisterSystemCallback](/api/capi/relay/registersystemcallback) for its fields.

:::

## Usage

```mdx-code-block
<BrowserWindow>
<Tabs>
<TabItem value="csharp" label="C#">
```

```csharp
<%= data.branding.codePrefix %>.RelayService.EnableDirectStatus(true);
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
<%= data.branding.codePrefix %>->getRelayService()->enableDirectStatus(true);
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
[[<%= data.branding.codePrefix %> relayService] enableDirectStatus:true];
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
<%= data.branding.codePrefix %>.getRelayService().enableDirectStatus(true);
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
<%= data.branding.codePrefix %>.relay.enableDirectStatus(true);
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
<%= data.branding.codePrefix %>.relayService.enableDirectStatus(true);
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
<%= data.branding.codePrefix %>.relay_service.enable_direct_status(true)
```

```mdx-code-block
</TabItem>
<TabItem value="lua" label="Lua">
```

```lua
<%= data.branding.codePrefix %>.relay:enableDirectStatus(true)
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
