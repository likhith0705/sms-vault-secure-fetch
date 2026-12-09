export const requestLifecycleNodes = [
  // --- LAYER 1: CLIENTS (x=50 to x=250) ---
  {
    id: 'user',
    type: 'customNode',
    position: { x: 50, y: 300 },
    data: {
      title: 'User',
      category: 'user',
      icon: 'User',
      subtitle: 'Sends/Receives SMS',
      description: 'Initiates data queries, storage, or deletion requests via text messaging.',
      technology: 'Cellular network (SMS)',
      responsibility: 'Trigger operations by texting keywords to the system.',
      source: 'User Interaction',
      color: '#3b82f6'
    }
  },
  {
    id: 'tasker',
    type: 'customNode',
    position: { x: 300, y: 150 },
    data: {
      title: 'Tasker / Android',
      category: 'mobile',
      icon: 'Smartphone',
      subtitle: 'Custom Automation',
      description: 'Automates text messages or forwards intercepted incoming SMS directly as JSON webhooks.',
      technology: 'Tasker Scripting / HTTP POST',
      responsibility: 'Automates HTTP requests for custom client integrations.',
      source: 'Client Setup (Android)',
      color: '#10b981'
    }
  },
  {
    id: 'twilio',
    type: 'customNode',
    position: { x: 300, y: 450 },
    data: {
      title: 'Twilio SMS Gateway',
      category: 'external',
      icon: 'MessageSquare',
      subtitle: 'Webhook Trigger',
      description: 'Receives standard SMS and routes them to the Cloud Function endpoint as urlencoded form data.',
      technology: 'Twilio Gateway / Webhooks',
      responsibility: 'Maps cellular SMS signals to standard cloud webhooks.',
      source: 'Twilio Console Config',
      color: '#ef4444'
    }
  },

  // --- LAYER 2: API LAYER (x=550 to x=800) ---
  {
    id: 'cloud_run',
    type: 'customNode',
    position: { x: 600, y: 300 },
    data: {
      title: 'Google Cloud Run',
      category: 'cloud',
      icon: 'Cloud',
      subtitle: 'Serverless Runtime',
      description: 'Hosts the Secure-Fetch entrypoint and receives incoming HTTPS Webhook triggers.',
      technology: 'Google Cloud Run / Python 3.11',
      responsibility: 'Handles request scaling, container hosting, and runtime logging.',
      source: 'src/secure_fetch/main.py',
      sourceLink: 'https://github.com/likhith0705/sms-vault-secure-fetch/blob/main/src/secure_fetch/main.py#L14',
      color: '#f59e0b'
    }
  },
  {
    id: 'sms_handler',
    type: 'customNode',
    position: { x: 850, y: 300 },
    data: {
      title: 'SMS Handler',
      category: 'processing',
      icon: 'Sliders',
      subtitle: 'Request Router',
      description: 'Extracts message body, detects client type (Twilio Form vs custom JSON), and determines response formatting.',
      technology: 'Python (Flask Request)',
      responsibility: 'Routes parsed request content to the command parser. Sender authentication and Twilio signature validation are not implemented in this handler yet.',
      source: 'src/secure_fetch/sms_handler.py',
      sourceLink: 'https://github.com/likhith0705/sms-vault-secure-fetch/blob/main/src/secure_fetch/sms_handler.py#L80',
      color: '#8b5cf6'
    }
  },

  // --- LAYER 3: PARSING & BRANCHING (x=1100) ---
  {
    id: 'command_parser',
    type: 'customNode',
    position: { x: 1100, y: 300 },
    data: {
      title: 'Command Parser',
      category: 'processing',
      icon: 'Cpu',
      subtitle: 'Lexer & Validator',
      description: 'Parses raw SMS text into a structured CommandType and validates parameters (keywords and values).',
      technology: 'Python Dataclasses & Enums',
      responsibility: 'Extracts commands (GET, STORE, DELETE) and validates keywords.',
      source: 'src/secure_fetch/command_parser.py',
      sourceLink: 'https://github.com/likhith0705/sms-vault-secure-fetch/blob/main/src/secure_fetch/command_parser.py#L45',
      color: '#8b5cf6'
    }
  },

  // --- LAYER 4: OPERATIONAL BRANCHES (x=1350) ---
  {
    id: 'branch_store',
    type: 'customNode',
    position: { x: 1350, y: 120 },
    data: {
      title: 'STORE Command',
      category: 'processing',
      icon: 'ArrowDownCircle',
      subtitle: 'Write Request',
      description: 'Handles the STORE route. Ensures keyword and value parameters are present in request.',
      technology: 'Python Command Engine',
      responsibility: 'Formats payloads for database creation/updates.',
      source: 'src/secure_fetch/command_parser.py',
      sourceLink: 'https://github.com/likhith0705/sms-vault-secure-fetch/blob/main/src/secure_fetch/command_parser.py#L85',
      color: '#3b82f6'
    }
  },
  {
    id: 'branch_get',
    type: 'customNode',
    position: { x: 1350, y: 270 },
    data: {
      title: 'GET Command',
      category: 'processing',
      icon: 'Search',
      subtitle: 'Read Request',
      description: 'Handles the GET route. Validates that the retrieval keyword is supplied.',
      technology: 'Python Command Engine',
      responsibility: 'Prepares retrieval request for the Firestore client.',
      source: 'src/secure_fetch/command_parser.py',
      sourceLink: 'https://github.com/likhith0705/sms-vault-secure-fetch/blob/main/src/secure_fetch/command_parser.py#L68',
      color: '#10b981'
    }
  },
  {
    id: 'branch_delete',
    type: 'customNode',
    position: { x: 1350, y: 420 },
    data: {
      title: 'DELETE Command',
      category: 'processing',
      icon: 'Trash2',
      subtitle: 'Delete Request',
      description: 'Handles the DELETE route. Ensures target deletion key is supplied.',
      technology: 'Python Command Engine',
      responsibility: 'Prepares deletion request for the Firestore client.',
      source: 'src/secure_fetch/command_parser.py',
      sourceLink: 'https://github.com/likhith0705/sms-vault-secure-fetch/blob/main/src/secure_fetch/command_parser.py#L72',
      color: '#ef4444'
    }
  },
  {
    id: 'branch_invalid',
    type: 'customNode',
    position: { x: 1350, y: 570 },
    data: {
      title: 'Invalid Command',
      category: 'processing',
      icon: 'AlertTriangle',
      subtitle: 'Syntax Error Flow',
      description: 'Catches invalid inputs and syntax exceptions, triggering usage guidance response.',
      technology: 'Python Exception Handling',
      responsibility: 'Generates error summaries and commands instructions.',
      source: 'src/secure_fetch/responses.py',
      sourceLink: 'https://github.com/likhith0705/sms-vault-secure-fetch/blob/main/src/secure_fetch/responses.py#L22',
      color: '#f59e0b'
    }
  },

  // --- LAYER 5: DATABASE SERVICES (x=1650 to x=1900) ---
  {
    id: 'firestore_service',
    type: 'customNode',
    position: { x: 1650, y: 270 },
    data: {
      title: 'Firestore Service',
      category: 'database',
      icon: 'Database',
      subtitle: 'GCP SDK Wrapper',
      description: 'Performs document writes, lookups, and deletions. Controls client initialization and connection logging.',
      technology: 'Google Cloud Firestore SDK',
      responsibility: 'Translates parsed logic into actual database operations.',
      source: 'src/secure_fetch/firestore_service.py',
      sourceLink: 'https://github.com/likhith0705/sms-vault-secure-fetch/blob/main/src/secure_fetch/firestore_service.py#L15',
      color: '#ec4899'
    }
  },
  {
    id: 'firestore_db',
    type: 'customNode',
    position: { x: 1900, y: 270 },
    data: {
      title: 'Firestore DB',
      category: 'database',
      icon: 'HardDrive',
      subtitle: 'Vault Collection',
      description: 'Cloud Firestore Serverless database containing key-value pairings within the "vault" collection.',
      technology: 'GCP Serverless Firestore',
      responsibility: 'Persists prototype text values in Firestore; production confidentiality and per-user access isolation are not established by this service alone.',
      source: 'GCP NoSQL Collection',
      color: '#ec4899'
    }
  },

  // --- LAYER 6: RESPONSES (x=2150 to x=2450) ---
  {
    id: 'responses',
    type: 'customNode',
    position: { x: 2150, y: 300 },
    data: {
      title: 'Response Templates',
      category: 'response',
      icon: 'FileText',
      subtitle: 'Message Formatter',
      description: 'Matches operation outputs with success templates or formatted missing/not found error responses.',
      technology: 'Python String Formatting',
      responsibility: 'Builds user-friendly output strings.',
      source: 'src/secure_fetch/responses.py',
      sourceLink: 'https://github.com/likhith0705/sms-vault-secure-fetch/blob/main/src/secure_fetch/responses.py',
      color: '#14b8a6'
    }
  },
  {
    id: 'twiml_format',
    type: 'customNode',
    position: { x: 2400, y: 200 },
    data: {
      title: 'TwiML XML',
      category: 'response',
      icon: 'Code',
      subtitle: 'Twilio Formatter',
      description: 'Wraps response message strings in standard TwiML `<Response><Message>...</Message></Response>` tags.',
      technology: 'Python (xml.sax.saxutils)',
      responsibility: 'Formats outputs for Twilio parsing compatibility.',
      source: 'src/secure_fetch/utils.py',
      sourceLink: 'https://github.com/likhith0705/sms-vault-secure-fetch/blob/main/src/secure_fetch/utils.py#L32',
      color: '#14b8a6'
    }
  },
  {
    id: 'raw_format',
    type: 'customNode',
    position: { x: 2400, y: 400 },
    data: {
      title: 'Plain Text',
      category: 'response',
      icon: 'AlignLeft',
      subtitle: 'JSON Client Formatter',
      description: 'Sends the raw text message back inside a standard HTTP plain-text response payload.',
      technology: 'HTTP Content-Type: text/plain',
      responsibility: 'Enables simple terminal/Android client compatibility.',
      source: 'src/secure_fetch/sms_handler.py',
      sourceLink: 'https://github.com/likhith0705/sms-vault-secure-fetch/blob/main/src/secure_fetch/sms_handler.py#L148',
      color: '#14b8a6'
    }
  }
];

export const requestLifecycleEdges = [
  // User to entry points
  {
    id: 'e_user_tasker',
    source: 'user',
    target: 'tasker',
    label: 'JSON Payload',
    animated: true,
    style: { stroke: '#10b981' }
  },
  {
    id: 'e_user_twilio',
    source: 'user',
    target: 'twilio',
    label: 'SMS Text',
    animated: true,
    style: { stroke: '#ef4444' }
  },

  // Entry points to Cloud Run
  {
    id: 'e_tasker_run',
    source: 'tasker',
    target: 'cloud_run',
    label: 'HTTP POST (JSON)',
    animated: true,
    style: { stroke: '#10b981' }
  },
  {
    id: 'e_twilio_run',
    source: 'twilio',
    target: 'cloud_run',
    label: 'HTTP POST (urlencoded)',
    animated: true,
    style: { stroke: '#ef4444' }
  },

  // Cloud Run to SMS Handler
  {
    id: 'e_run_handler',
    source: 'cloud_run',
    target: 'sms_handler',
    label: 'Flask Request',
    animated: true,
    style: { stroke: '#f59e0b' }
  },

  // SMS Handler to Parser
  {
    id: 'e_handler_parser',
    source: 'sms_handler',
    target: 'command_parser',
    label: 'String command',
    animated: true,
    style: { stroke: '#8b5cf6' }
  },

  // Parser to branches
  {
    id: 'e_parser_store',
    source: 'command_parser',
    target: 'branch_store',
    label: 'STORE request',
    style: { stroke: '#3b82f6' }
  },
  {
    id: 'e_parser_get',
    source: 'command_parser',
    target: 'branch_get',
    label: 'GET request',
    style: { stroke: '#10b981' }
  },
  {
    id: 'e_parser_delete',
    source: 'command_parser',
    target: 'branch_delete',
    label: 'DELETE request',
    style: { stroke: '#ef4444' }
  },
  {
    id: 'e_parser_invalid',
    source: 'command_parser',
    target: 'branch_invalid',
    label: 'Parsing Failure',
    style: { stroke: '#f59e0b', strokeDasharray: '5,5' }
  },

  // Branches to Firestore Service
  {
    id: 'e_store_service',
    source: 'branch_store',
    target: 'firestore_service',
    label: 'set_document()',
    style: { stroke: '#3b82f6' }
  },
  {
    id: 'e_get_service',
    source: 'branch_get',
    target: 'firestore_service',
    label: 'get_document()',
    style: { stroke: '#10b981' }
  },
  {
    id: 'e_delete_service',
    source: 'branch_delete',
    target: 'firestore_service',
    label: 'delete_document()',
    style: { stroke: '#ef4444' }
  },

  // Firestore Service to DB
  {
    id: 'e_service_db',
    source: 'firestore_service',
    target: 'firestore_db',
    label: 'Firestore SDK Call',
    animated: true,
    style: { stroke: '#ec4899' }
  },

  // DB back to Service (read results)
  {
    id: 'e_db_service',
    source: 'firestore_db',
    target: 'firestore_service',
    label: 'Document status/data',
    style: { stroke: '#ec4899', strokeDasharray: '3,3' }
  },

  // Service to Responses
  {
    id: 'e_service_responses',
    source: 'firestore_service',
    target: 'responses',
    label: 'Status code & raw results',
    style: { stroke: '#8b5cf6' }
  },

  // Invalid branch to Responses (skip DB)
  {
    id: 'e_invalid_responses',
    source: 'branch_invalid',
    target: 'responses',
    label: 'Syntax error string',
    style: { stroke: '#f59e0b' }
  },

  // Responses to formatters
  {
    id: 'e_responses_twiml',
    source: 'responses',
    target: 'twiml_format',
    label: 'If Twilio Client',
    style: { stroke: '#14b8a6' }
  },
  {
    id: 'e_responses_raw',
    source: 'responses',
    target: 'raw_format',
    label: 'If Custom JSON Client',
    style: { stroke: '#14b8a6' }
  },

  // Formatters back to User (represented as curved edges looping back)
  {
    id: 'e_twiml_user',
    source: 'twiml_format',
    target: 'user',
    label: 'TwiML XML Reply',
    animated: true,
    style: { stroke: '#ef4444' }
  },
  {
    id: 'e_raw_user',
    source: 'raw_format',
    target: 'user',
    label: 'Plain Text Response',
    animated: true,
    style: { stroke: '#10b981' }
  }
];

export const deploymentNodes = [
  {
    id: 'dep_dev',
    type: 'customNode',
    position: { x: 50, y: 300 },
    data: {
      title: 'Developer',
      category: 'user',
      icon: 'GitBranch',
      subtitle: 'Code Creator',
      description: 'Writes Python functions and configures deployment environment scripts.',
      technology: 'Git / VS Code',
      responsibility: 'Maintains codebase integrity and updates GCP runtime configurations.',
      source: 'Developer System',
      color: '#3b82f6'
    }
  },
  {
    id: 'dep_git',
    type: 'customNode',
    position: { x: 300, y: 300 },
    data: {
      title: 'Source Code / GitHub',
      category: 'processing',
      icon: 'Github',
      subtitle: 'Version Control',
      description: 'Houses source configurations, automated CI pipelines, and deployment settings.',
      technology: 'GitHub Actions / CI Workflow',
      responsibility: 'Builds, runs quality tests, and deploys packages on branch merges.',
      source: '.github/workflows/ci.yml',
      sourceLink: 'https://github.com/likhith0705/sms-vault-secure-fetch/blob/main/.github/workflows/ci.yml',
      color: '#8b5cf6'
    }
  },
  {
    id: 'dep_docker',
    type: 'customNode',
    position: { x: 550, y: 300 },
    data: {
      title: 'Docker Build & Deploy',
      category: 'processing',
      icon: 'Container',
      subtitle: 'Containerization',
      description: 'Builds the Python 3.11 runtime environment. Deploys function to Google Cloud.',
      technology: 'Docker / gcloud CLI',
      responsibility: 'Packages service for uniform container execution in serverless targets.',
      source: 'Dockerfile, docker-compose.yml',
      sourceLink: 'https://github.com/likhith0705/sms-vault-secure-fetch/blob/main/Dockerfile',
      color: '#8b5cf6'
    }
  },
  {
    id: 'dep_cloudrun',
    type: 'customNode',
    position: { x: 800, y: 300 },
    data: {
      title: 'Google Cloud Run',
      category: 'cloud',
      icon: 'Cloud',
      subtitle: 'Google Cloud Function (2nd Gen)',
      description: 'Serverless engine running the packaged Python 3.11 application.',
      technology: 'Python 3.11 Runtime / Cloud Run Serverless',
      responsibility: 'Hosts the Python endpoint and executes command parsers and database queries.',
      source: 'src/secure_fetch/main.py',
      sourceLink: 'https://github.com/likhith0705/sms-vault-secure-fetch/blob/main/src/secure_fetch/main.py',
      color: '#f59e0b'
    }
  },
  {
    id: 'dep_firestore',
    type: 'customNode',
    position: { x: 1050, y: 420 },
    data: {
      title: 'Cloud Firestore',
      category: 'database',
      icon: 'Database',
      subtitle: 'Serverless database',
      description: 'Stores key-value document entries inside vault collection.',
      technology: 'GCP Firestore NoSQL',
      responsibility: 'Provides document storage and retrieval; security depends on project configuration and application-level access controls.',
      source: 'GCP Firestore console',
      color: '#ec4899'
    }
  },
  {
    id: 'dep_endpoint',
    type: 'customNode',
    position: { x: 1050, y: 180 },
    data: {
      title: 'HTTP Endpoint / API',
      category: 'cloud',
      icon: 'Network',
      subtitle: 'HTTPS Trigger',
      description: 'The public HTTPS url exposed by Cloud Functions to ingest payloads.',
      technology: 'HTTPS Webhook Endpoint',
      responsibility: 'Receives external API requests and sends plain text/XML replies.',
      source: 'Deployed Function URL',
      color: '#f59e0b'
    }
  },
  {
    id: 'dep_tasker',
    type: 'customNode',
    position: { x: 1300, y: 180 },
    data: {
      title: 'Tasker Script',
      category: 'mobile',
      icon: 'Sliders',
      subtitle: 'Android Integration',
      description: 'Script triggered by device events to exchange JSON messages with the REST API endpoint.',
      technology: 'Android Tasker / Webhooks',
      responsibility: 'Performs device actions and database fetches without cellular SMS fees.',
      source: 'Mobile Client Config',
      color: '#10b981'
    }
  },
  {
    id: 'dep_sms',
    type: 'customNode',
    position: { x: 1550, y: 180 },
    data: {
      title: 'Twilio SMS Network',
      category: 'external',
      icon: 'MessageSquare',
      subtitle: 'SMS Gateway Integration',
      description: 'Forwards cellular SMS to API and wraps API outputs back into standard SMS messages.',
      technology: 'Twilio Webhook Mapping',
      responsibility: 'Coordinates carrier text messages with the serverless backend.',
      source: 'Twilio Console Config',
      color: '#ef4444'
    }
  }
];

export const deploymentEdges = [
  {
    id: 'dep_e_dev_git',
    source: 'dep_dev',
    target: 'dep_git',
    label: 'git push',
    animated: true,
    style: { stroke: '#3b82f6' }
  },
  {
    id: 'dep_e_git_docker',
    source: 'dep_git',
    target: 'dep_docker',
    label: 'CI Build / Package',
    animated: true,
    style: { stroke: '#8b5cf6' }
  },
  {
    id: 'dep_e_docker_run',
    source: 'dep_docker',
    target: 'dep_cloudrun',
    label: 'gcloud deploy',
    animated: true,
    style: { stroke: '#8b5cf6' }
  },
  {
    id: 'dep_e_run_firestore',
    source: 'dep_cloudrun',
    target: 'dep_firestore',
    label: 'GCP IAM Auth / CRUD queries',
    animated: true,
    style: { stroke: '#ec4899' }
  },
  {
    id: 'dep_e_run_endpoint',
    source: 'dep_cloudrun',
    target: 'dep_endpoint',
    label: 'Exposes HTTP webhook URL',
    style: { stroke: '#f59e0b' }
  },
  {
    id: 'dep_e_endpoint_tasker',
    source: 'dep_endpoint',
    target: 'dep_tasker',
    label: 'Invokes API',
    style: { stroke: '#10b981' }
  },
  {
    id: 'dep_e_tasker_sms',
    source: 'dep_tasker',
    target: 'dep_sms',
    label: 'Triggers SMS fallback',
    style: { stroke: '#ef4444' }
  }
];
