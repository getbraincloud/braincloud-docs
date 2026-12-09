# ResumeDirect

Reconnects to the players in a running direct match who went silent, without a new direct connect attempt. Returns `true` if it started, and `false` when this player isn't in a running direct match.

:::info
Direct connect is available from 6.2. It isn't available on Roblox or WebGL, and in JavaScript it runs only under Node, not in a browser.
:::

:::note

- It retries only the players lost to silence (no packets for 10 seconds), reusing this match's keys and addresses. Players who left the match aren't retried.
- A player who left a direct match can instead connect back into the same lobby with connection type `DIRECT` within 60 seconds, unless the match has ended or they were the last player to leave.
- With [EnableDirectStatus](/api/capi/relay/enabledirectstatus) on, the `DIRECT_STATUS` system message shows each player's state, including `quiet` (silent for 2 seconds or more) and `lost`.

:::

## Usage

```mdx-code-block
<BrowserWindow>
<Tabs>
<TabItem value="csharp" label="C#">
```

```csharp
// Retry the players who went silent in this direct match
if (!<%= data.branding.codePrefix %>.RelayService.ResumeDirect())
{
    Debug.Log("Not in a running direct match");
}
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
// Retry the players who went silent in this direct match
if (!<%= data.branding.codePrefix %>->getRelayService()->resumeDirect())
{
    std::cout << "Not in a running direct match" << std::endl;
}
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
// Retry the players who went silent in this direct match
if (![[<%= data.branding.codePrefix %> relayService] resumeDirect]) {
    NSLog(@"Not in a running direct match");
}
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
// Retry the players who went silent in this direct match
if (!<%= data.branding.codePrefix %>.getRelayService().resumeDirect()) {
    System.out.println("Not in a running direct match");
}
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
// Retry the players who went silent in this direct match
if (!<%= data.branding.codePrefix %>.relay.resumeDirect()) {
    console.log("Not in a running direct match");
}
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
// Retry the players who went silent in this direct match
if (!<%= data.branding.codePrefix %>.relayService.resumeDirect()) {
  print("Not in a running direct match");
}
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
# Retry the players who went silent in this direct match
if not <%= data.branding.codePrefix %>.relay_service.resume_direct():
	print("Not in a running direct match")
```

```mdx-code-block
</TabItem>
<TabItem value="lua" label="Lua">
```

```lua
-- Retry the players who went silent in this direct match
if not <%= data.branding.codePrefix %>.relay:resumeDirect() then
    print("Not in a running direct match")
end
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
