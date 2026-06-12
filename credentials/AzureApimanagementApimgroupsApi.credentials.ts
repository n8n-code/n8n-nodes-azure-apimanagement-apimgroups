import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureApimanagementApimgroupsApi implements ICredentialType {
        name = 'N8nDevAzureApimanagementApimgroupsApi';

        displayName = 'Azure Apimanagement Apimgroups API';

        icon: Icon = { light: 'file:../nodes/AzureApimanagementApimgroups/azure-apimanagement-apimgroups.png', dark: 'file:../nodes/AzureApimanagementApimgroups/azure-apimanagement-apimgroups.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Apimanagement Apimgroups API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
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
