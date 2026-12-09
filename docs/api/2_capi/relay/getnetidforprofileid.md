# GetNetIdForProfileId

Returns the netId associated with a profileId.

## Usage

```mdx-code-block
<BrowserWindow>
<Tabs>
<TabItem value="csharp" label="C#">
```

```csharp
<%= data.branding.codePrefix %>.RelayService.GetNetIdForProfileId();
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
<%= data.branding.codePrefix %>->getRelayService()->getNetIdForProfileId();
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
int netId = [[<%= data.branding.codePrefix %> relayService] getNetIdForProfileId:profileId];
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
int netId = <%= data.branding.codePrefix %>.getRelayService().getNetIdForProfileId(profileId);
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
<%= data.branding.codePrefix %>.relay.getNetIdForProfileId();
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
var profileId = "pppppp";
​
int netId = _bc.relayService.getNetIdForProfileId(profileId);
```

```mdx-code-block
</TabItem>
<TabItem value="roblox" label="Roblox">
```

```lua
local profileId = "pppppp"

local netId = <%= data.branding.codePrefix %>.relay:getNetIdForProfileId(profileId)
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
local profileId = "aaa-bbb-ccc-ddd"

local netId = <%= data.branding.codePrefix %>.relay:getNetIdForProfileId(profileId)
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
