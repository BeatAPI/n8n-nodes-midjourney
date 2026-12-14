import type {
  IDataObject,
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
} from 'n8n-workflow';

export class Midjourney implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'Midjourney (BeatAPI)',
    name: 'midjourneyBeatApi',
    group: ['transform'],
    version: 1,
    subtitle: '={{$parameter["model"] + " · " + $parameter["action"]}}',
    description: 'Generate, vary, upscale, blend, retexture, edit, and describe Midjourney V9 & V8.2 images via BeatAPI',
    defaults: { name: 'Midjourney (BeatAPI)' },
    inputs: ['main'],
    outputs: ['main'],
    credentials: [{ name: 'beatApiApi', required: true }],
    properties: [
      {
        displayName: 'Model',
        name: 'model',
        type: 'options',
        default: 'mj-v9',
        options: [
          { name: 'Midjourney V9 (mj-v9)', value: 'mj-v9' },
          { name: 'Midjourney V8.2 (mj-v8.2)', value: 'mj-v8.2' },
        ],
      },
      {
        displayName: 'Action',
        name: 'action',
        type: 'options',
        default: 'generate',
        options: [
          { name: 'Generate', value: 'generate' },
          { name: 'Variation', value: 'variation' },
          { name: 'Blend', value: 'blend' },
          { name: 'Upscale (V8.2)', value: 'upscale' },
          { name: 'Reroll (V8.2)', value: 'reroll' },
          { name: 'Retexture (V8.2)', value: 'retexture' },
          { name: 'Edit (V8.2)', value: 'edit' },
          { name: 'Describe (V8.2)', value: 'describe' },
          { name: 'Get Task Status', value: 'status' },
        ],
      },
      {
        displayName: 'Prompt',
        name: 'prompt',
        type: 'string',
        typeOptions: { rows: 3 },
        default: '',
        description: 'Prompt text with optional flags (--ar, --s, --sref, --raw). Do not include --v, --fast, or --hd.',
      },
      {
        displayName: 'Aspect Ratio',
        name: 'aspectRatio',
        type: 'options',
        default: '16:9',
        options: [
          { name: '1:1', value: '1:1' },
          { name: '16:9', value: '16:9' },
          { name: '9:16', value: '9:16' },
          { name: '3:2', value: '3:2' },
          { name: '2:3', value: '2:3' },
          { name: '4:3', value: '4:3' },
          { name: '3:4', value: '3:4' },
          { name: '21:9', value: '21:9' },
          { name: '4:5', value: '4:5' },
          { name: '5:4', value: '5:4' },
        ],
      },
      {
        displayName: 'Quality',
        name: 'quality',
        type: 'options',
        default: 'standard',
        options: [
          { name: 'Standard (~1K, 4 images)', value: 'standard' },
          { name: 'HD (~2K, 4 images)', value: 'hd' },
          { name: '4K (~6K single image, V9 only)', value: '4k' },
        ],
      },
      {
        displayName: 'Speed (V8.2 Only)',
        name: 'speed',
        type: 'options',
        default: 'relax',
        options: [
          { name: 'Relax (2-5 min, $0.055 incl. HD)', value: 'relax' },
          { name: 'Fast (1-3 min, $0.08 / $0.11 HD)', value: 'fast' },
        ],
      },
      {
        displayName: 'Draft Mode (V8.2 Generate Only)',
        name: 'draft',
        type: 'boolean',
        default: false,
      },
      {
        displayName: 'Source Task ID',
        name: 'sourceTaskId',
        type: 'string',
        default: '',
        description: 'Completed Midjourney task ID (task_...) for variation, upscale, reroll, or status.',
      },
      {
        displayName: 'Tile Index (1-4)',
        name: 'index',
        type: 'number',
        typeOptions: { minValue: 1, maxValue: 4 },
        default: 1,
      },
      {
        displayName: 'Reference Image URLs (Comma-Separated HTTPS)',
        name: 'images',
        type: 'string',
        default: '',
      },
      {
        displayName: 'Callback Webhook URL',
        name: 'callbackUrl',
        type: 'string',
        default: '',
      },
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const out: INodeExecutionData[] = [];
    const creds = (await this.getCredentials('beatApiApi')) as IDataObject;
    const baseUrl = String(creds.baseUrl || 'https://api.beatapi.io').replace(/\/+$/, '');

    for (let i = 0; i < items.length; i++) {
      const model = String(this.getNodeParameter('model', i));
      const action = String(this.getNodeParameter('action', i));

      if (action === 'status') {
        const taskId = String(this.getNodeParameter('sourceTaskId', i)).trim();
        const response = await this.helpers.httpRequestWithAuthentication.call(this, 'beatApiApi', {
          method: 'GET',
          url: `${baseUrl}/v1/tasks/${encodeURIComponent(taskId)}`,
          json: true,
        });
        out.push({ json: (response?.data ?? response) as IDataObject });
        continue;
      }

      const body: IDataObject = { model, action };
      const prompt = String(this.getNodeParameter('prompt', i) || '').trim();
      const aspectRatio = String(this.getNodeParameter('aspectRatio', i) || '').trim();
      const quality = String(this.getNodeParameter('quality', i) || '').trim();
      const speed = String(this.getNodeParameter('speed', i) || '').trim();
      const draft = Boolean(this.getNodeParameter('draft', i));
      const sourceTaskId = String(this.getNodeParameter('sourceTaskId', i) || '').trim();
      const index = Number(this.getNodeParameter('index', i));
      const rawImages = String(this.getNodeParameter('images', i) || '').trim();
      const callbackUrl = String(this.getNodeParameter('callbackUrl', i) || '').trim();

      const images = rawImages
        ? rawImages
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : [];

      if (prompt && !['upscale', 'blend', 'describe'].includes(action)) body.prompt = prompt;
      if (images.length > 0 && ['generate', 'retexture', 'edit', 'blend', 'describe'].includes(action)) {
        body.images = images;
      }
      if (aspectRatio && ['generate', 'blend'].includes(action)) body.aspect_ratio = aspectRatio;
      if (['variation', 'upscale', 'reroll'].includes(action)) body.source_task_id = sourceTaskId;
      if (['variation', 'upscale'].includes(action)) body.index = index;
      if (model === 'mj-v9') {
        if (action === 'generate' && quality) body.quality = quality;
      } else {
        if (speed && action !== 'describe') body.speed = speed;
        if (quality && quality !== '4k' && !['upscale', 'describe'].includes(action)) body.quality = quality;
        if (draft && action === 'generate') body.draft = true;
      }
      if (callbackUrl) body.callback_url = callbackUrl;

      const response = await this.helpers.httpRequestWithAuthentication.call(this, 'beatApiApi', {
        method: 'POST',
        url: `${baseUrl}/v1/images/tasks`,
        body,
        json: true,
      });

      out.push({ json: (response?.data ?? response) as IDataObject });
    }

    return [out];
  }
}
