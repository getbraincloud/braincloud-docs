# TryGetConnectOptionsFromRoomReady

Works out what [ConnectFromRoomReady](/api/capi/relay/connectfromroomready) would connect with, without connecting. Use it to log the choice, or to adjust it before calling [Connect](/api/capi/relay/connect) yourself. The rules are the same as for ConnectFromRoomReady.

:::info
Direct connect is available from 6.2. It isn't available on Roblox or WebGL, and in JavaScript it runs only under Node, not in a browser.
:::

## Method Parameters

| Parameter | Description |
| --------- | ----------- |
| preferredType | `WEBSOCKET`, `TCP` or `UDP` (in C++, `WS`, `TCP` or `UDP`; in GDScript, `"ws"`, `"tcp"` or `"udp"`; JavaScript reaches relay servers over `WEBSOCKET` only): the transport to use where the server offers a choice. |
| useSsl | Use a secure WebSocket (wss) when connecting over WebSocket. |
| roomReady | The `ROOM_READY` event as the lobby callback received it, as a JSON string or already parsed. In C++, the JSON string. |
| connectionType | Out: the transport to pass to Connect. `DIRECT` for a lobby that connected its members directly. |
| options | Out: the options to pass to Connect. In C++, a `RelayConnectOptions` with `host`, `port`, `passcode`, `lobbyId` and `ssl`. |
| error | Out: why the event can't be used, or null. |

## Returns

`true` when the event can be used, and `false` otherwise, with the reason in `error`.

JavaScript returns `{ ok, connectionType, options }` or `{ ok: false, error }`, GDScript returns `{ connection_type, options }` or `{ error }`, and Lua returns `ok, connectionType, options, error`.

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

RelayConnectionType connectionType;
RelayConnectOptions options;
string error;

if (<%= data.branding.codePrefix %>.RelayService.TryGetConnectOptionsFromRoomReady(RelayConnectionType.UDP, false, roomReadyJson,
    out connectionType, out options, out error))
{
    Debug.Log("Connecting with " + connectionType);
    <%= data.branding.codePrefix %>.RelayService.Connect(connectionType, options, successCallback, failureCallback);
}
else
{
    Debug.Log("Can't connect: " + error);
}
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
// this implements IRelayConnectCallback
eRelayConnectionType connectionType;
RelayConnectOptions options;
std::string error;

if (<%= data.branding.codePrefix %>->getRelayService()->tryGetConnectOptionsFromRoomReady(eRelayConnectionType::UDP, false, roomReadyJson,
    connectionType, options, error))
{
    <%= data.branding.codePrefix %>->getRelayService()->connect(connectionType, options.host, options.port, options.passcode, options.lobbyId, this);
}
else
{
    std::cout << "Can't connect: " << error << std::endl;
}
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
BCRelayConnectSuccessCompletionBlock successBlock; // define callback
BCRelayConnectFailureCompletionBlock failureBlock; // define callback

BCRelayConnectionType connectionType;
NSDictionary *options = nil;
NSString *error = nil;

if ([[<%= data.branding.codePrefix %> relayService] tryGetConnectOptionsFromRoomReady:BC_CONNECTION_TYPE_UDP
                                                useSsl:false
                                             roomReady:roomReadyJson
                                        connectionType:&connectionType
                                               options:&options
                                                 error:&error])
{
    [[<%= data.branding.codePrefix %> relayService] connect:connectionType
                              host:options[@"host"]
                              port:[options[@"port"] intValue]
                          passcode:options[@"passcode"]
                           lobbyId:options[@"lobbyId"]
                    connectSuccess:successBlock
                    connectFailure:failureBlock
                          cbObject:nil];
}
else
{
    NSLog(@"Can't connect: %@", error);
}
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
// this implements IRelayConnectCallback
RelayConnectOptionsResult result = <%= data.branding.codePrefix %>.getRelayService().tryGetConnectOptionsFromRoomReady(RelayConnectionType.UDP, false, roomReadyJson);

if (result.isOk()) {
    System.out.println("Connecting with " + result.getConnectionType());
    <%= data.branding.codePrefix %>.getRelayService().connect(result.getConnectionType(), result.getOptions(), this);
} else {
    System.out.println("Can't connect: " + result.getError());
}
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
// Returns { ok: true, connectionType, options } or { ok: false, error }
var result = <%= data.branding.codePrefix %>.relay.tryGetConnectOptionsFromRoomReady(<%= data.branding.codePrefix %>.relay.ConnectionType.WEBSOCKET, false, roomReady);

if (result.ok) {
    console.log("Connecting with " + result.connectionType);
    <%= data.branding.codePrefix %>.relay.connect(result.options,
        function () { console.log("Connected"); },
        function (message, status, reasonCode) { console.log("Failed | " + message); });
} else {
    console.log("Can't connect: " + result.error);
}
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
var result = <%= data.branding.codePrefix %>.relayService.tryGetConnectOptionsFromRoomReady(
    preferredType: RelayConnectionType.udp, useSsl: false, roomReady: roomReadyJson);

if (result.ok) {
  print("Connecting with ${result.connectionType}");
  <%= data.branding.codePrefix %>.relayService.connect(
      connectionType: result.connectionType!,
      options: result.options!,
      onSuccess: successCallback,
      onFailure: failureCallback);
} else {
  print("Can't connect: ${result.error}");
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
# Returns {connection_type, options} or {error}
var result: Dictionary = <%= data.branding.codePrefix %>.relay_service.try_get_connect_options_from_room_ready(BrainCloudRelay.CONNECTION_TYPE_UDP, false, room_ready)

if result.has("error"):
	print("Can't connect: %s" % result.error)
else:
	print("Connecting with %s" % result.connection_type)
	<%= data.branding.codePrefix %>.relay_service.relay_connect(result.options, _on_relay_connected, _on_relay_failed)
```

```mdx-code-block
</TabItem>
<TabItem value="lua" label="Lua">
```

```lua
local ok, connectionType, options, err = <%= data.branding.codePrefix %>.relay:tryGetConnectOptionsFromRoomReady(<%= data.branding.codePrefix %>.relay.ConnectionType.UDP, false, roomReady)

if ok then
    print("Connecting with " .. connectionType)
    <%= data.branding.codePrefix %>.relay:connect(connectionType, options, onSuccess, onFailure)
else
    print("Can't connect: " .. err)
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
