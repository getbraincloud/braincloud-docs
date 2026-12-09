# Send

Send a packet to peer(s).

## Method Parameters

| Parameter | Description                                                                                               |
| --------- | --------------------------------------------------------------------------------------------------------- |
| data      | Byte array for the data to send                                                                           |
| size      | Size of data in bytes                                                                                     |
| toNetId   | The net id to send to, TO_ALL_PLAYERS to relay to all                                                     |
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

<%= data.branding.codePrefix %>.RelayService.Send(data, size, toNetId, reliable, ordered, channel);
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
<%= data.branding.codePrefix %>->getRelayService()->send(const uint8_t* in_data, int in_size, uint64_t toNetId, bool in_reliable, bool in_ordered, eRelayChannel in_channel);
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
NSData *data = [@"Hello" dataUsingEncoding:NSUTF8StringEncoding];

[[<%= data.branding.codePrefix %> relayService] send:data toNetId:netId reliable:YES ordered:YES channel:0];
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
byte[] data = "Hello".getBytes(StandardCharsets.UTF_8);

<%= data.branding.codePrefix %>.getRelayService().send(data, netId, true, true, RelayService.CHANNEL_HIGH_PRIORITY_1);
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
<%= data.branding.codePrefix %>.relay.send(const uint8_t* in_data, int in_size, uint64_t toNetId, bool in_reliable, bool in_ordered, eRelayChannel in_channel);
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
int aNetId = 2;
Uint8List bytes = utf8.encode("Some Data here");
​
_bc.relayService.send(bytes, aNetId,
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
local toNetId = 1
local reliable = true
local ordered = true
local channel = <%= data.branding.codePrefix %>.relay.CHANNEL_HIGH_PRIORITY_1

<%= data.branding.codePrefix %>.relay:send(data, toNetId, reliable, ordered, channel)
```

```mdx-code-block
</TabItem>
<TabItem value="gdscript" label="GDScript">
```

```gdscript
var a_net_id = 2
var bytes = utf8.encode("Some Data here")

var result = await <%= data.branding.codePrefix %>.relay_service.send(true, true, BrainCloudRelay.channelHighPriority_1)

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
local data = "Hello"
local toNetId = 1
local reliable = true
local ordered = true
local channel = <%= data.branding.codePrefix %>.relay.CHANNEL_HIGH_PRIORITY_1

<%= data.branding.codePrefix %>.relay:send(data, toNetId, reliable, ordered, channel)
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
