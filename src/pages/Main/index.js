import React, {useState, useCallback, useEffect } from "react";
import { FaGithub, FaPlus, FaSpinner, FaBars, FaTrash } from 'react-icons/fa'
import { Container, Form, SubmitButton, List, DeleteButton } from "./style";
import { Link } from 'react-router-dom';

import api from '../../services/api';

 export default function Main() {
    const [newRepo, setNewRepo] = useState('');
    const [repositorios, setRepositorios] = useState(() => {
        const repoStorage = localStorage.getItem('repos');
        return repoStorage ? JSON.parse(repoStorage) : [];
    });
    const [loading, setLoading] = useState(false);
    const [alert, setAlert] = useState(null);

    //Salva os repositórios no localStorage
    useEffect(() => {
        localStorage.setItem('repos', JSON.stringify(repositorios));
    }, [repositorios]);

    const handleSubmit = useCallback((e) => {
        e.preventDefault();

        async function submit() {
            setLoading(true);
            try {
                if (newRepo === '') {
                    throw new Error('Você precisa indicar um repositório');
                }
                const response = await api.get(`/repos/${newRepo}`);
            
                const hasRepo = repositorios.find(r => r.name === newRepo);
                if (hasRepo) {
                    throw new Error('Repositório duplicado');
                }

                const data = {
                    name: response.data.full_name,
            };
        
            setRepositorios((prevRepositorios) => [...prevRepositorios, data]);
            setNewRepo('');
            } catch (error) {
                setAlert(true);
                console.log(error);
            } finally {
                setLoading(false);
            }
            
        }

        submit();
    }, [newRepo, repositorios]);

    function handleInputChange(e) {
        setNewRepo(e.target.value);
        setAlert(null);
    }

    const handleDelete = useCallback((repo) => {
        const find = repositorios.filter(r => r.name !== repo);
        setRepositorios(find);
    }, [repositorios]);

     return (
        <>
        <Container>            
            <h1>
                <FaGithub size={25} />
                Meus Repositórios
            </h1>

            <Form onSubmit={handleSubmit} error={alert ? 1 : 0}>
                <input 
                type="text" 
                placeholder="Adicionar Repositório" 
                value={newRepo}
                onChange={handleInputChange}
                />

                <SubmitButton loading={loading ? 1 : 0}>
                    {loading ? (
                        <FaSpinner color="#FFF" size={14} />
                    ) : (
                        <FaPlus color="#FFF" size={14} />
                    )}
                </SubmitButton>
            </Form>

            <List>
                {repositorios.map(repo => (
                    <li key={repo.name}>

                        <span>
                            <DeleteButton onClick={() => handleDelete(repo.name)}>
                            <FaTrash size={16} />
                            </DeleteButton>
                            {repo.name}
                        </span>
                        <Link to={`/repositorio/${encodeURIComponent(repo.name)}`}>
                            <FaBars size={20} />
                        </Link>
                    </li>
                ))}
            </List>
         </Container>
        </>
     );
 }

