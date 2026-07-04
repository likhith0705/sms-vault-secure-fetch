# Import the necessary libraries
from google.cloud import firestore

# Initialize the Firestore client to interact with the database
db = firestore.Client()

def manage_vault_android(request):
    
    # Get the JSON data sent by the Android phone
    request_json = request.get_json(silent=True)
    
    # Extract the message body and sender's number from our custom payload
    incoming_msg = ""
    if request_json and 'message' in request_json:
        incoming_msg = request_json['message'].strip()

    # Command Parsing and Logic
    parts = incoming_msg.split()
    command = parts[0].lower() if parts else ""
    reply_text = ""

    if command == 'get' and len(parts) == 2:
        # Handle GET command
        keyword_to_find = parts[1]
        try:
            doc_ref = db.collection('vault').document(keyword_to_find)
            doc = doc_ref.get()
            if doc.exists:
                data = doc.to_dict().get('value', 'Error: "value" field missing.')
                reply_text = f"Data for '{keyword_to_find}':\n{data}"
            else:
                reply_text = f"Sorry, no data found for the keyword '{keyword_to_find}'."
        except Exception as e:
            reply_text = "A server error occurred while retrieving data."

    elif command == 'store' and len(parts) >= 3:
        # Handle STORE command
        keyword_to_store = parts[1]
        value_to_store = " ".join(parts[2:])
        try:
            doc_ref = db.collection('vault').document(keyword_to_store)
            doc_ref.set({'value': value_to_store})
            reply_text = f"Success! Data for '{keyword_to_store}' has been stored."
        except Exception as e:
            reply_text = "A server error occurred while storing data."

    elif command == 'delete' and len(parts) == 2:
        # Handle DELETE Command
        keyword_to_delete = parts[1]
        try:
            doc_ref = db.collection('vault').document(keyword_to_delete)
            if doc_ref.get().exists:
                doc_ref.delete()
                reply_text = f"Success! Data for '{keyword_to_delete}' has been deleted."
            else:
                reply_text = f"Cannot delete. No data found for the keyword '{keyword_to_delete}'."
        except Exception as e:
            reply_text = "A server error occurred while deleting data."
            
    else:
        # Handle INVALID command
        reply_text = "Invalid command. Use:\nget <key>\nstore <key> <value>\ndelete <key>"
        
    # Return the composed reply text. The Android phone will receive this as the HTTP response.
    return reply_text