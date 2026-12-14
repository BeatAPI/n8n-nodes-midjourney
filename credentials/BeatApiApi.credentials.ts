import type { IAuthenticateGeneric, ICredentialType, INodeProperties } from 'n8n-workflow';

export class BeatApiApi implements ICredentialType {
  name = 'beatApiApi';
  displayName = 'BeatAPI API';
  documentationUrl = 'https://beatapi.io/midjourney-api';
  properties: INodeProperties[] = [
    {
      displayName: 'API Key',
      name: 'apiKey',
      type: 'string',
      typeOptions: { password: true },
      default: '',
      description: 'Create an API key at https://beatapi.io/dashboard/apikeys',
    },
    {
      displayName: 'Base URL',
      name: 'baseUrl',
      type: 'string',
      default: 'https://api.beatapi.io',
    },
  ];
  authenticate: IAuthenticateGeneric = {
    type: 'generic',
    properties: {
      headers: {
        Authorization: '=Bearer {{$credentials.apiKey}}',
      },
    },
  };
}
