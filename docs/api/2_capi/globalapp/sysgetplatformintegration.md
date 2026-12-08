# SysGetPlatformIntegration

Returns one store's settings from **Design › Integrations › Platforms**, including its secrets, so that a script can call the store's own APIs directly: for example, to check a subscription's status with Apple, Google or Steam.

<PartialServop service_name="globalApp" operation_name="SYS_GET_PLATFORM_INTEGRATION" />

:::caution
This call returns secrets: private keys, client secrets and publisher keys. Once a store's **Script Accessible** option is turned on, anyone who can write and run the app's scripts can read that store's secrets. That includes team members whose only access is to cloud code, and Builder API keys that are limited to scripts.
:::

## Who can call it

All of these must hold, or the call is refused:

1. **It is called from cloud code.** Clients and the API Explorer can't call it directly, and neither can S2S servers. A server that needs a store's settings runs an S2S-callable script that calls it.
2. **The script that makes the call belongs to the app, and is neither client callable nor peer callable.** Scripts that are S2S callable may call it, and so may scripts with none of the callable flags set: those run by scheduled jobs, API hooks, webhooks or other scripts. Only the script making the call is checked, not any script that ran it.
3. **The store's Script Accessible option is on.** It is off by default, and is set per store on its panel in **Design › Integrations › Platforms**. Windows and Windows Phone share the Microsoft panel's option.

## Method Parameters
Parameter | Description
--------- | -----------
platform | The store to return, as the store id passed to `AppStore.verifyPurchase`: `itunes`, `googlePlay`, `steam`, `amazon`, `metaHorizon`, `epicGames`, `facebook`, `windows` or `windowsPhone`. Case doesn't matter.

## Fields returned

Each store returns only the settings its purchase verification uses, plus `platform`. Every field listed is always present, and is `null` when it hasn't been filled in.

Platform | Fields
-------- | ------
`itunes` | `iTunesBundleId`, `iTunesInAppPurchaseSharedSecret`, `iTunesInappIntegrationEnabled`, `useAppStoreServerApi`, `appleId`, `bundleId`, `issuerId`, `keyId`, `encodedKey`
`googlePlay` | `googlePackageName`, `googlePlayServiceAccountJson`, `googleServiceAccountEmail`, `googleServiceAccountCertificate` (the legacy .p12 key, base64 encoded)
`steam` | `steamAppId`, `steamPublisherKey`, `steamSandboxOverride`, `defaultCurrency`
`amazon` | `sharedSecret`
`metaHorizon` | `appId`, `appSecret`
`epicGames` | `clientId`, `trustedServerClientId`, `trustedServerClientSecret`, `deploymentId`, `sandboxId`
`facebook` | `fbId`, `fbSecret`
`windows`, `windowsPhone` | `azureADWebIntegrationEnabled`, `clientId`, `tenantId`, `clientSecret` (the Microsoft panel's Azure AD app)

`platform` in the response is the store's id as listed above, whatever case the request used.

Sign-in settings (for example Google Sign-In's client secret, or Sign in with Apple) are not returned: only store settings.

## Usage

```mdx-code-block
<BrowserWindow>
<Tabs>
<TabItem value="csharp" label="C#">
```

```csharp
// Cloud Code only. To view example, switch to the Cloud Code tab
```

```mdx-code-block
</TabItem>
<TabItem value="cpp" label="C++">
```

```cpp
// Cloud Code only. To view example, switch to the Cloud Code tab
```

```mdx-code-block
</TabItem>
<TabItem value="objectivec" label="Obj-C">
```

```objectivec
// Cloud Code only. To view example, switch to the Cloud Code tab
```

```mdx-code-block
</TabItem>
<TabItem value="java" label="Java">
```

```java
// Cloud Code only. To view example, switch to the Cloud Code tab
```

```mdx-code-block
</TabItem>
<TabItem value="js" label="JavaScript">
```

```javascript
// Cloud Code only. To view example, switch to the Cloud Code tab
```

```mdx-code-block
</TabItem>
<TabItem value="dart" label="Dart">
```

```dart
// Cloud Code only. To view example, switch to the Cloud Code tab
```

```mdx-code-block
</TabItem>
<TabItem value="roblox" label="Roblox">
```

```lua
-- Cloud Code only. To view example, switch to the Cloud Code tab
```

```mdx-code-block
</TabItem>
<TabItem value="gdscript" label="GDScript">
```

```gdscript
# Cloud Code only. To view example, switch to the Cloud Code tab
```

```mdx-code-block
</TabItem>
<TabItem value="lua" label="Lua">
```

```lua
-- Cloud Code only. To view example, switch to the Cloud Code tab
```

```mdx-code-block
</TabItem>
<TabItem value="cfs" label="Cloud Code">
```

```cfscript
var platform = "steam";
var globalAppProxy = bridge.getGlobalAppServiceProxy();

var postResult = globalAppProxy.sysGetPlatformIntegration(platform);
if (postResult.status == 200) {
    var publisherKey = postResult.data.steamPublisherKey;
    // Call the store's own API with it
}
```

```mdx-code-block
</TabItem>
<TabItem value="r" label="Raw">
```

```r
{
    "service": "globalApp",
    "operation": "SYS_GET_PLATFORM_INTEGRATION",
    "data": {
        "platform": "steam"
    }
}
```

```mdx-code-block
</TabItem>
</Tabs>
</BrowserWindow>
```

<details>
<summary>JSON Response</summary>

```json
{
    "data": {
        "platform": "steam",
        "steamAppId": "480",
        "steamPublisherKey": "A1B2C3D4E5F6A7B8C9D0E1F2A3B4C5D6",
        "steamSandboxOverride": false,
        "defaultCurrency": "USD"
    },
    "status": 200
}
```
</details>

<details>
<summary>Common Error Code</summary>

### Status Codes
Code | Name | Description
---- | ---- | -----------
40616 | CLOUD_CODE_ONLY_METHOD | The call didn't come from cloud code: a client or an S2S server called it directly. Call it from a script.
40346 | INSUFFICIENT_PERMISSIONS | The script making the call is client callable or peer callable, belongs to another app, or couldn't be found, or no script made the call (as when it's tried from the API Explorer). Call it from a script that belongs to the app and is neither client nor peer callable.
40601 | FEATURE_NOT_ENABLED | The store's Script Accessible option is off. Turn it on in the store's panel in Design › Integrations › Platforms.
40660 | INVALID_PARAMETER_VALUE | `platform` isn't one of the supported stores. The message lists the supported ones.
40358 | MISSING_REQUIRED_PARAMETER | `platform` is missing.

</details>
