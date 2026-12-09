# Connect

Start off a connection, based off connection type to <%= data.branding.productName %>'s Relay Servers. Connect options come in from "ROOM_ASSIGNED" lobby callback

:::tip
In C#, [ConnectFromRoomReady](/api/capi/relay/connectfromroomready) reads the connect options from the lobby's `ROOM_READY` event for you, for every kind of server and for [direct connect](/api/capi/relay/enabledirectconnect).
:::

## Method Parameters

| Parameter      | Description                                            |
| -------------- | ------------------------------------------------------ |
| connectionType | The connection type. INVALID, WEBSOCKET, TCP, UDP, MAX. In C#, also DIRECT, for a lobby whose members connected directly: only the options' lobbyId is used. |
| options        | Options sent in the connection                         |

## Usage

```mdx-code-block
<BrowserWindow>
<Tabs>
<TabItem value="csharp" label="C#">
```

```csharp
RelayConnectionType connectionType = RelayConnectionType.WEBSOCKET;
Dictionary<string, object> options = null;

SuccessCallback successCallback = (response, cbObject) =>
{
    Debug.Log(string.Format("Success | {0}", response));
};
FailureCallback failureCallback = (status, code, error, cbObject) =>
{
    Debug.Log(string.Format("Failed | {0}  {1}  {2}", status, code, error));
};

<%= data.branding.codePrefix %>.RelayService.Connect(connectionType, options, successCallback, failureCallback);
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
<%= data.branding.codePrefix %>->getRelayService()->connect(eRelayConnectionType.WEBSOCKET, server.host, port, server.passcode, server.lobbyId, this);
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
BCRelayConnectSuccessCompletionBlock successBlock = ^(NSString *jsonData, BCCallbackObject cbObject) {
    NSLog(@"Connected");
};
BCRelayConnectFailureCompletionBlock failureBlock = ^(NSString *errorMessage, BCCallbackObject cbObject) {
    NSLog(@"Failed | %@", errorMessage);
};

// host, port, passcode and lobbyId come from the lobby's ROOM_ASSIGNED event
[[<%= data.branding.codePrefix %> relayService] connect:BC_CONNECTION_TYPE_WS
                                host:host
                                port:port
                            passcode:passcode
                             lobbyId:lobbyId
                      connectSuccess:successBlock
                      connectFailure:failureBlock
                            cbObject:nil];
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
// this implements IRelayConnectCallback
// The options come from the lobby's ROOM_ASSIGNED event
JSONObject options = new JSONObject();
options.put("ssl", false);
options.put("host", connectData.getString("address"));
options.put("port", connectData.getJSONObject("ports").getInt("ws"));
options.put("passcode", data.getString("passcode"));
options.put("lobbyId", data.getString("lobbyId"));

<%= data.branding.codePrefix %>.getRelayService().connect(RelayConnectionType.WEBSOCKET, options, this);

public void relayConnectSuccess(JSONObject jsonData) {
    System.out.println("Connected");
}
public void relayConnectFailure(String errorMessage) {
    System.out.println("Failed | " + errorMessage);
}
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
<%= data.branding.codePrefix %>.relay.connect(eRelayConnectionType.WEBSOCKET, server.host, port, server.passcode, server.lobbyId, result =>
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
void successCallback(Map<String, dynamic>?  jsonResponse) {
    // Did connect.
    // Your code
}
void failureCallback(Map<String, dynamic>?  jsonError) {
  dynamic errorMap = (jsonError is String) ? json.decode(jsonError) : jsonError;
  // Your code
}
// data is retrieved from the onLobby event ROOM_ASSIGNED here.
RelayConnectOptions connectOptions = RelayConnectOptions(
                  false,
                  data["connectData"]["address"],
                  data["connectData"]["ports"]["ws"],
                  data["passcode"],
                  data["lobbyId"]);
​
ServerResponse result = await _bc.relayService.connect(eRelayConnectionType:RelayConnectionType.WEBSOCKET, options:connectOptions, onSuccess:successCallback, onFailure:failureCallback);
```

```mdx-code-block
</TabItem>
<TabItem value="roblox" label="Roblox">
```

```lua
-- options come from the lobby ROOM_ASSIGNED event
local options = {
    host = data.connectData.address,
    port = data.connectData.ports.ws,
    ssl = false,
    passcode = data.passcode,
    lobbyId = data.lobbyId
}
local successCallback = function(response)
    -- connected
end
local failureCallback = function(response)
    -- your code
end

<%= data.branding.codePrefix %>.relay:connect(options, successCallback, failureCallback)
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
-- `room` is the data of the lobby ROOM_READY event (see registerRTTLobbyCallback).
local connectionType = <%= data.branding.codePrefix %>.relay.ConnectionType.UDP
local options = {
    host = room.connectData.address,
    port = room.connectData.ports.udp,
    passcode = room.passcode,
    lobbyId = room.lobbyId
}

local onSuccess = function(message)
    print("Connected to relay server")
end
local onFailure = function(message)
    print("Relay connection failed | " .. tostring(message))
end

<%= data.branding.codePrefix %>.relay:connect(connectionType, options, onSuccess, onFailure)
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
