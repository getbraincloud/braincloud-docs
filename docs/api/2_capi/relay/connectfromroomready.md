# ConnectFromRoomReady

Connects to a lobby's match from its `ROOM_READY` event, whatever kind of server the lobby launched, or peer to peer when the lobby connected its members directly. It reads the address, port, passcode and lobby id from the event, so the game doesn't have to.

This is the way to connect for a lobby type that uses [direct connect](/api/capi/relay/enabledirectconnect): a direct lobby's `ROOM_READY` has no server address, and no `ROOM_ASSIGNED` event comes before it.

:::info
Direct connect is available from 6.2. It isn't available on Roblox or WebGL, and in JavaScript it runs only under Node, not in a browser.
:::

## Method Parameters

| Parameter | Description |
| --------- | ----------- |
| preferredType | `WEBSOCKET`, `TCP` or `UDP` (in C++, `WS`, `TCP` or `UDP`; in GDScript, `"ws"`, `"tcp"` or `"udp"`; JavaScript reaches relay servers over `WEBSOCKET` only): the transport to use where the server offers a choice. |
| useSsl | Use a secure WebSocket (wss) when connecting over WebSocket. |
| roomReady | The `ROOM_READY` event as the lobby callback received it: the JSON string, or the parsed event (or its `data` object) as a `Dictionary<string, object>`. In C++, the JSON string of the event or its `data` object. |
| success | Called once connected, as for [Connect](/api/capi/relay/connect). |
| failure | Called if the connection fails, as for [Connect](/api/capi/relay/connect), and also when the event can't be used. |
| callback | C++ only, in place of `success` and `failure`: the `IRelayConnectCallback`, as for [Connect](/api/capi/relay/connect). |

:::note

How it connects depends on the kind of server the lobby used:

- **Direct** (`connectData.type` is `"direct"`): peer to peer, as `RelayConnectionType.DIRECT`, over the connection the lobby's direct connect attempt set up. `preferredType` and `useSsl` don't apply: the traffic is always protected with the lobby's cipher.
- **<%= data.branding.productName %> relay servers and Edgegap**: the port for `preferredType` (`WEBSOCKET`, `TCP` or `UDP`). There is no fallback to another type: if the server doesn't offer that port, the connect fails. With `useSsl` and `WEBSOCKET`, the server's secure WebSocket URL is used.
- **GameLift and i3D**: their one port, over WebSocket, whatever type was preferred.

`useSsl` only applies to WebSocket, and never falls back to an insecure connection: the connect fails if the server offers no secure WebSocket (Edgegap, GameLift, i3D, or a relay server without secure connections enabled).

An event that can't be used is reported to `failure` (status 403, reason code `RS_CLIENT_ERROR`) before this call returns.

:::

## Usage

```mdx-code-block
<BrowserWindow>
<Tabs>
<TabItem value="csharp" label="C#">
```

```csharp
SuccessCallback successCallback = (response, cbObject) =>
{
    Debug.Log(string.Format("Connected | {0}", response));
};
FailureCallback failureCallback = (status, code, error, cbObject) =>
{
    Debug.Log(string.Format("Failed | {0}  {1}  {2}", status, code, error));
};

// From the lobby callback (RegisterRTTLobbyCallback)
void OnLobbyEvent(string json)
{
    var message = JsonReader.Deserialize<Dictionary<string, object>>(json);
    if ((string)message["operation"] == "ROOM_READY")
    {
        <%= data.branding.codePrefix %>.RelayService.ConnectFromRoomReady(RelayConnectionType.UDP, false, json, successCallback, failureCallback);
    }
}
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
// From the lobby callback (registerRTTLobbyCallback); this implements IRelayConnectCallback
void rttCallback(const std::string& jsonData)
{
    Json::Value message;
    Json::Reader reader;
    reader.parse(jsonData, message);
    if (message["operation"].asString() == "ROOM_READY")
    {
        <%= data.branding.codePrefix %>->getRelayService()->connectFromRoomReady(eRelayConnectionType::UDP, false, jsonData, this);
    }
}
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
BCRelayConnectSuccessCompletionBlock successBlock; // define callback
BCRelayConnectFailureCompletionBlock failureBlock; // define callback

// From the lobby callback (registerRTTLobbyCallback), on its ROOM_READY event
[[<%= data.branding.codePrefix %> relayService] connectFromRoomReady:BC_CONNECTION_TYPE_UDP
                               useSsl:false
                            roomReady:jsonData
                       connectSuccess:successBlock
                       connectFailure:failureBlock
                             cbObject:nil];
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
// From the lobby callback (registerRTTLobbyCallback); this implements IRelayConnectCallback
public void rttCallback(String jsonData) {
    JSONObject message = new JSONObject(jsonData);
    if (message.getString("operation").equals("ROOM_READY")) {
        <%= data.branding.codePrefix %>.getRelayService().connectFromRoomReady(RelayConnectionType.UDP, false, jsonData, this);
    }
}
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
// From the lobby callback, on its ROOM_READY event. This client library reaches relay servers over WebSocket;
// direct connect is Node only.
if (result.operation === "ROOM_READY") {
    <%= data.branding.codePrefix %>.relay.connectFromRoomReady(<%= data.branding.codePrefix %>.relay.ConnectionType.WEBSOCKET, false, result,
        function () {
            console.log("Connected");
        },
        function (message, status, reasonCode) {
            console.log("Failed | " + status + " " + reasonCode + " " + message);
        });
}
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
void successCallback(Map<String, dynamic>? jsonResponse) {
  print("Connected");
}
void failureCallback(Map<String, dynamic>? jsonError) {
  print("Failed | $jsonError");
}

// From the lobby callback (registerRTTLobbyCallback), on its ROOM_READY event
<%= data.branding.codePrefix %>.relayService.connectFromRoomReady(
    preferredType: RelayConnectionType.udp,
    useSsl: false,
    roomReady: jsonData,
    onSuccess: successCallback,
    onFailure: failureCallback);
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
# From the lobby callback, on its ROOM_READY event
func _on_lobby_event(event: Dictionary) -> void:
	if event.get("operation") == "ROOM_READY":
		<%= data.branding.codePrefix %>.relay_service.connect_from_room_ready(BrainCloudRelay.CONNECTION_TYPE_UDP, false, event, _on_relay_connected, _on_relay_failed)

func _on_relay_connected(result: Dictionary) -> void:
	print("Connected")

func _on_relay_failed(result: Dictionary) -> void:
	print("Failed: %s" % result.get("status_message", ""))
```

```mdx-code-block
</TabItem>
<TabItem value="lua" label="Lua">
```

```lua
local onSuccess = function(message)
    print("Connected")
end
local onFailure = function(message, status, reasonCode)
    print("Failed | " .. tostring(status) .. " " .. tostring(reasonCode) .. " " .. tostring(message))
end

-- From the lobby callback (registerRTTLobbyCallback), on its ROOM_READY event
if event.operation == "ROOM_READY" then
    <%= data.branding.codePrefix %>.relay:connectFromRoomReady(<%= data.branding.codePrefix %>.relay.ConnectionType.UDP, false, event, onSuccess, onFailure)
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
