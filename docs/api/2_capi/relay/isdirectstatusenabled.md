# IsDirectStatusEnabled

Returns whether `DIRECT_STATUS` messages are sent to the system callback, as set by [EnableDirectStatus](/api/capi/relay/enabledirectstatus).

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
bool enabled = <%= data.branding.codePrefix %>.RelayService.IsDirectStatusEnabled();
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
bool enabled = <%= data.branding.codePrefix %>->getRelayService()->isDirectStatusEnabled();
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
bool enabled = [[<%= data.branding.codePrefix %> relayService] isDirectStatusEnabled];
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
boolean enabled = <%= data.branding.codePrefix %>.getRelayService().isDirectStatusEnabled();
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
var enabled = <%= data.branding.codePrefix %>.relay.isDirectStatusEnabled();
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
bool enabled = <%= data.branding.codePrefix %>.relayService.isDirectStatusEnabled();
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
var enabled: bool = <%= data.branding.codePrefix %>.relay_service.is_direct_status_enabled()
```

```mdx-code-block
</TabItem>
<TabItem value="lua" label="Lua">
```

```lua
local enabled = <%= data.branding.codePrefix %>.relay:isDirectStatusEnabled()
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
