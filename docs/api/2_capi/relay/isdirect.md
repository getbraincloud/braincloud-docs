# IsDirect

Returns whether this player is connecting or connected to the other players directly, peer to peer, rather than through a relay server.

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
if (<%= data.branding.codePrefix %>.RelayService.IsDirect)
{
    Debug.Log("This match is connected peer to peer");
}
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
if (<%= data.branding.codePrefix %>->getRelayService()->isDirect())
{
    std::cout << "This match is connected peer to peer" << std::endl;
}
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
if ([[<%= data.branding.codePrefix %> relayService] isDirect]) {
    NSLog(@"This match is connected peer to peer");
}
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
if (<%= data.branding.codePrefix %>.getRelayService().isDirect()) {
    System.out.println("This match is connected peer to peer");
}
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
if (<%= data.branding.codePrefix %>.relay.isDirect()) {
    console.log("This match is connected peer to peer");
}
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
if (<%= data.branding.codePrefix %>.relayService.isDirect()) {
  print("This match is connected peer to peer");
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
if <%= data.branding.codePrefix %>.relay_service.is_direct():
	print("This match is connected peer to peer")
```

```mdx-code-block
</TabItem>
<TabItem value="lua" label="Lua">
```

```lua
if <%= data.branding.codePrefix %>.relay:isDirect() then
    print("This match is connected peer to peer")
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
