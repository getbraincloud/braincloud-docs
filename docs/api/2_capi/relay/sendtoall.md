# SendToAll

Send a packet to all except yourself.

## Method Parameters

| Parameter | Description                                                                                               |
| --------- | --------------------------------------------------------------------------------------------------------- |
| data      | Byte array for the data to send                                                                           |
| size      | Size of data in bytes                                                                                     |
| reliable  | Send this reliably or not                                                                                 |
| ordered   | Received this ordered or not                                                                              |
| channel   | One of: (CHANNEL_HIGH_PRIORITY_1, CHANNEL_HIGH_PRIORITY_2, CHANNEL_NORMAL_PRIORITY, CHANNEL_LOW_PRIORITY) |

## Usage

```mdx-code-block
<BrowserWindow>
<Tabs>
<TabItem value="csharp" label="C#">
```

```csharp
RSDataCallback rsDataCallback = (response) =>
{
    Debug.Log(string.Format("Success | {0}", response));
};

<%= data.branding.codePrefix %>.RelayService.SendToAll(data, size, reliable, ordered, channel);
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
<%= data.branding.codePrefix %>->getRelayService()->sendToAll(const uint8_t* in_data, int in_size, bool in_reliable, bool in_ordered, eRelayChannel in_channel);
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
NSData *data = [@"Hello" dataUsingEncoding:NSUTF8StringEncoding];

[[<%= data.branding.codePrefix %> relayService] sendToAll:data reliable:YES ordered:YES channel:0];
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
byte[] data = "Hello".getBytes(StandardCharsets.UTF_8);

<%= data.branding.codePrefix %>.getRelayService().sendToAll(data, true, true, RelayService.CHANNEL_HIGH_PRIORITY_1);
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
<%= data.branding.codePrefix %>.relay.sendToAll(const uint8_t* in_data, int in_size, bool in_reliable, bool in_ordered, eRelayChannel in_channel);
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
int aNetId = 2;
Uint8List bytes = utf8.encode("Some Data here");
​
_bc.relayService.sendToAll(bytes,
          reliable: true,
          ordered: true,
          channel: BrainCloudRelay.channelHighPriority_1);
```

```mdx-code-block
</TabItem>
<TabItem value="roblox" label="Roblox">
```

```lua
local data = "Hello"
local reliable = true
local ordered = true
local channel = <%= data.branding.codePrefix %>.relay.CHANNEL_HIGH_PRIORITY_1

<%= data.branding.codePrefix %>.relay:sendToAll(data, reliable, ordered, channel)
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
local data = "Hello"
local reliable = true
local ordered = true
local channel = <%= data.branding.codePrefix %>.relay.CHANNEL_HIGH_PRIORITY_1

<%= data.branding.codePrefix %>.relay:sendToAll(data, reliable, ordered, channel)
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
