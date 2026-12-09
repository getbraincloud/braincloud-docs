# GetPing

Get the current ping for our user. Note: Pings are not distributed among other members. Your game will have to bundle it inside a packet and distribute to other peers.

When the players are connected directly (see [direct connect](/api/capi/relay/enabledirectconnect)), the ping is the longest round trip to any other player.

## Usage

```mdx-code-block
<BrowserWindow>
<Tabs>
<TabItem value="csharp" label="C#">
```

```csharp
<%= data.branding.codePrefix %>.RelayService.GetPing();
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
<%= data.branding.codePrefix %>->getRelayService()->getPing();
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
int ping = [<%= data.branding.codePrefix %> relayService].ping;
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
int ping = <%= data.branding.codePrefix %>.getRelayService().getPing();
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
<%= data.branding.codePrefix %>.relay.getPing();
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
int pingTime = _bc.relayService.getPing();
```

```mdx-code-block
</TabItem>
<TabItem value="roblox" label="Roblox">
```

```lua
local pingTime = <%= data.branding.codePrefix %>.relay:getPing()
```

```mdx-code-block
</TabItem>
<TabItem value="gdscript" label="GDScript">
```

```gdscript
var result = await <%= data.branding.codePrefix %>.relay_service.get_ping()

if result.status == 200:
	print("Success")
else:
	print("Failed: %s" % result.status_message)
```

```mdx-code-block
</TabItem>
<TabItem value="lua" label="Lua">
```

```lua
local ping = <%= data.branding.codePrefix %>.relay:getPing() -- milliseconds; 999 until the first ping returns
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
