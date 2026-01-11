import { useState } from 'react';
import { Text, View, TextInput, Button } from 'react-native';
import GroceryItem from './components/GroceryItem';

export default function App() {
    const [text, setText] = useState('');
    const [error, setError] = useState(null);
    const [items, setItems] = useState([
        { id: 1, isCompleted: false, text: "Go to the shop" },
        { id: 2, isCompleted: false, text: "Take discount card with you" },
    ]);

    const textChangeHandler = (value) => {
        setText(value);
    };

    const createGroceryHandler = () => {
        if (!text) {
            return setError('Grocery item text is required!');
        }

        if (text.length < 3) {
            return setError('Grocery item text is too short');
        }

        const lastItemId = items[items.length - 1]?.id || 0;

        const newGrocery = {
            id: lastItemId + 1,
            text,
            isCompleted: false,
        };

        setError(null);
        setItems(oldItems => [...oldItems, newGrocery]);
        setText('');
    };

    const toggleGroceryHandler = (groceryId) => {
        setItems(items => items.map(item => item.id === groceryId ? { ...item, isCompleted: !item.isCompleted } : item));
    };

    const deleteGroceryHandler = (groceryId) => {
        setItems(items => items.filter(item => item.id !== groceryId));
    };

    return (
        <View style={styles.body}>
            <View>
                <Text style={styles.heading}>Grocery List</Text>
            </View>

            <View style={styles.inputContainer}>
                <TextInput
                    placeholder='Go to the shop!'
                    value={text}
                    onChangeText={textChangeHandler}
                    onSubmitEditing={createGroceryHandler}
                    style={styles.input}
                />

                <Button title='Create' onPress={createGroceryHandler} />
            </View>

            {error && (
                <Text style={styles.errorText}>{error}</Text>
            )}

            <View style={{ width: '100%' }}>
                {items.length === 0 ? (
                    <Text style={styles.emptyText}>No items in the list</Text>
                ) : (
                    items.map(item => (
                        <GroceryItem
                            key={item.id}
                            {...item}
                            onDone={toggleGroceryHandler}
                            onDelete={deleteGroceryHandler}
                        />
                    ))
                )}
            </View>
        </View>
    );
}

const styles = {
    body: {
        padding: 20,
        alignItems: 'center',
        gap: 30,
    },
    heading: {
        fontSize: 30,
        marginTop: 30,
        fontWeight: 'bold',
    },
    inputContainer: {
        flexDirection: 'row',
        borderWidth: 1,
        justifyContent: 'space-between',
        width: '100%',
        borderRadius: 5,
    },
    input: {
        flex: 1,
        padding: 10,
    },
    errorText: {
        textAlign: 'center',
        color: 'red',
    },
    emptyText: {
        textAlign: 'center',
        color: 'gray',
        fontStyle: 'italic',
    },
};
