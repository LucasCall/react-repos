import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Owner, Loading, BackButton, Issueslist } from "./style";
import { FaSpinner, FaArrowLeft } from 'react-icons/fa'

import api from "../../services/api";

export default function Repositorio() {
    const { repositorio: repositorioParam } = useParams();
    const [repositorio, setRepositorio] = useState({});
    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function load() {
      const nomeRepo = decodeURIComponent(repositorioParam);

      const [repositorioData, issuesData] = await Promise.all([
        api.get(`/repos/${nomeRepo}`),
        api.get(`/repos/${nomeRepo}/issues`, {
            params: {
                state: 'open',
                per_page: 5,
            }
        }),
      ]);

        setRepositorio(repositorioData.data);
        setIssues(issuesData.data);
        setLoading(false);
    }

    if (repositorioParam) load();

    
  }, [repositorioParam]);

  if(loading) {
    return (
        <Loading>
            <FaSpinner size={30} />
        </Loading>
    );
  }

  return(
    <Container>
        <BackButton to="/">
            <FaArrowLeft size={30} />
        </BackButton>

        <Owner>
            <img src={repositorio.owner?.avatar_url} alt={repositorio.owner?.login} />
            <h1>{repositorio.name}</h1>
            <p>{repositorio.description}</p>
        </Owner>

        <Issueslist>
            {issues.map(issue => (
                <li key={String(issue.id)}>
                    <img src={issue.user.avatar_url} alt={issue.user.login} /> 
                    <div>
                        <strong>
                            <a href={issue.html_url} target="_blank" rel="noopener noreferrer">
                                {issue.title}
                            </a>
                            
                            {issue.labels.map(label => (
                                <span key={String(label.id)}> {label.name}</span>
                            ))}

                        </strong>
                        <p>{issue.user.login}</p>
                    </div>
                </li>
            ))}
        </Issueslist>
    </Container>
  ) 
    
}
