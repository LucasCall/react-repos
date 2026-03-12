import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Owner, Loading, BackButton, Issueslist, PageActions, FilterList } from "./style";
import { FaSpinner, FaArrowLeft, FaCheckCircle, FaTimesCircle } from 'react-icons/fa'

import api from "../../services/api";

export default function Repositorio() {
    const { repositorio: repositorioParam } = useParams();
    const [repositorio, setRepositorio] = useState({});
    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [filters, setFilters] = useState([
        { state: 'all', label: 'Todas', active: true },
        { state: 'open', label: 'Abertas', active: false },
        { state: 'closed', label: 'Fechadas', active: false },
    ]);
    const [filterIndex, setFilterIndex] = useState(0);

  useEffect(() => {

    async function load() {
      const nomeRepo = decodeURIComponent(repositorioParam);

      const [repositorioData, issuesData] = await Promise.all([
        api.get(`/repos/${nomeRepo}`),
        api.get(`/repos/${nomeRepo}/issues`, {
            params: {
                state: filters.find(f => f.active).state,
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

    useEffect(() => {
        async function loadIssues() {
            const nomeRepo = decodeURIComponent(repositorioParam);

            const response = await api.get(`/repos/${nomeRepo}/issues`, {
                params: {
                    state: filters[filterIndex].state,
                    per_page: 5,
                    page: page,
                }
            });

            setIssues(response.data);
        }

        loadIssues();

    }, [page, repositorioParam, filterIndex, filters]);

    function handlePage(action) {
        setPage(action === 'back' ? page - 1 : page + 1);
    }

    function handleFilter(index) {
        setFilterIndex(index);
        setPage(1);
    }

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
            <h1>{repositorio.full_name}</h1>
            <p>{repositorio.description}</p>
        </Owner>

        <FilterList active={filterIndex}>
            {filters.map((filter, index) => (
                <button type="button" key={filter.label} 
                    onClick={() => handleFilter(index)}>
                    {filter.label}
                </button>
            ))}
        </FilterList>

        <Issueslist>
            {issues.map(issue => (
                <li key={String(issue.id)}>
                    <img src={issue.user.avatar_url} alt={issue.user.login} /> 
                    <div>
                        <span className={`state-tag ${issue.state}`}>
                            {issue.state === 'open' ? (
                                <FaCheckCircle aria-label="Aberta" style={{ color: '#00c458' }} />
                            ) : (
                                <FaTimesCircle aria-label="Fechada" style={{ color: '#fd3333' }} />
                            )}
                        </span>

                        <strong>
                            <a href={issue.html_url} target="_blank" rel="noopener noreferrer">
                                {issue.title}
                            </a>
                            

                            <div>
                            {issue.labels.map(label => (
                                    <span key={String(label.id)}> {label.name}</span>
                                ))}
                            </div>

                        </strong>
                        <p>{issue.user.login}</p>
                    </div>
                </li>
            ))}
        </Issueslist>
        <PageActions>
            <button type="button" onClick={()=> handlePage('back')}
                disabled={page < 2}
                >Voltar</button>
            <button type="button" onClick={()=> handlePage('next')}>Próxima</button>
        </PageActions>
    </Container>
  ) 
    
}
