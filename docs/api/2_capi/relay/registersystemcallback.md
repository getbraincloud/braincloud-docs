# RegisterSystemCallback

Register callback for RelayServer system messages.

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

<%= data.branding.codePrefix %>.RelayService.RegisterSystemCallback(rsDataCallback);
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
<%= data.branding.codePrefix %>->getRelayService()->registerSystemCallback(this);
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
BCRelaySystemEventBlock eventBlock = ^(NSString *jsonResponse, BCCallbackObject cbObject) {
    // op is CONNECT, NET_ID, DISCONNECT or MIGRATE_OWNER
};

[[<%= data.branding.codePrefix %> relayService] registerSystemCallback:eventBlock cbObject:nil];
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
// this implements IRelaySystemCallback
<%= data.branding.codePrefix %>.getRelayService().registerSystemCallback(this);

public void relaySystemCallback(JSONObject jsonData) {
    // jsonData.getString("op") is CONNECT, NET_ID, DISCONNECT or MIGRATE_OWNER
}
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
<%= data.branding.codePrefix %>.relay.registerSystemCallback(result =>
{
    var status = result.status;
    console.log(status + " : " + JSON.stringify(result, null, 2));
});
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
 void relayCallback(int netId, Uint8List data) {
   // Your code
 }
​
<%= data.branding.codePrefix %>.relayService.registerSystemCallback(relayCallback);

if (result.statusCode == 200) {
    print("Success");
} else {
    print("Failed ${result.error['status_message'] ?? result.error}");
}
```

```mdx-code-block
</TabItem>
<TabItem value="roblox" label="Roblox">
```

```lua
local relayCallback = function(jsonResponse)
    -- Your code
end

<%= data.branding.codePrefix %>.relay:registerSystemCallback(relayCallback)
```

```mdx-code-block
</TabItem>
<TabItem value="gdscript" label="GDScript">
```

```gdscript
var result = await <%= data.branding.codePrefix %>.relay_service.register_system_callback(relayCallback)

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
-- json.op is CONNECT, NET_ID, DISCONNECT or MIGRATE_OWNER
local systemCallback = function(json)
    print(json.op, json.profileId)
end

<%= data.branding.codePrefix %>.relay:registerSystemCallback(systemCallback)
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

<details>
<summary>DIRECT_STATUS</summary>

Direct connect progress, for a loading screen or HUD. Sent only after [EnableDirectStatus](/api/capi/relay/enabledirectstatus) is turned on (from 6.2): when the callback is registered, whenever the status changes, and once a second while a timer is running. It never contains addresses.

```json
{
    "op": "DIRECT_STATUS",
    "enabled": true,
    "networkTest": "Accepted",
    "natMapping": "eim",
    "udp": true,
    "stage": "Punching",
    "lobbyId": "23782:CursorPartyV2:1",
    "msLeft": 4200,
    "lastEvent": "reached net id 1, round trip 12 ms",
    "peers": [
        {
            "profileId": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
            "cxId": "23782:a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d:5gq0ugl8",
            "netId": 1,
            "state": "reached",
            "rttMs": 12,
            "silentMs": -1
        }
    ]
}
```

Field | Description
----- | -----------
enabled | Whether this player takes part in direct connect ([EnableDirectConnect](/api/capi/relay/enabledirectconnect)).
networkTest | The RTT connection's network test: `None`, `Testing`, `Sent`, `Accepted` or `Failed`.
natMapping | The player's NAT mapping type found by the test, for example `eim`. Left out before a test.
udp | Whether the player can send and receive UDP.
stage | `None`, `Gathering`, `Punching`, `Reached` (waiting for `ROOM_READY`), `Failed` (the lobby uses its relay server) or `Connected`.
lobbyId | The lobby being connected. Left out when there is none.
msLeft | Milliseconds left in the current stage, or -1 outside `Gathering` and `Punching`.
lastEvent | The latest step, in words. Left out when there is none.
peers | One entry per other player: `profileId`, `cxId`, `netId`, `state`, `rttMs` (round trip, -1 until measured) and `silentMs` (time since anything was received, -1 unless connected). While connecting, `state` is `punching` or `reached`; once connected, `waiting`, `connected`, `quiet` (silent for 2 seconds or more), `left` or `lost` (silent for 10 seconds). Players lost to silence can be retried with [ResumeDirect](/api/capi/relay/resumedirect).

</details>
